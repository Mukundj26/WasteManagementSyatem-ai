"""Local Ollama retrieval, with independent multilingual reference answers."""

import os, httpx
from pydantic import BaseModel, Field


class Question(BaseModel):
    text: str = Field(min_length=1, max_length=600)
    lang: int = Field(ge=1, le=3)


facts = [
    (
        "batter bulb paint बैटर बॅटर बल्ब रंग पेंट",
        "Use the designated special-care collection point for batteries, bulbs or paint.",
        "बॅटरी, बल्ब व रंग विशेष संकलन केंद्रात द्या.",
        "बैटरी, बल्ब और पेंट विशेष संग्रह केंद्र में दें।",
    ),
    (
        "phone electronic cable laptop मोबाईल मोबाइल केबल फोन",
        "Use an authorized electronics collection point.",
        "इलेक्ट्रॉनिक वस्तू अधिकृत ई-कचरा केंद्रात द्या.",
        "इलेक्ट्रॉनिक सामान अधिकृत ई-कचरा केंद्र में दें।",
    ),
    (
        "food peel fruit compost organic wet ओला अन्न गीला खाना फळ फल",
        "Use the wet stream for food scraps and fruit peels. Remove packaging first.",
        "अन्न व फळांच्या साली ओल्या कचऱ्यात टाका. पॅकिंग वेगळे करा.",
        "खाना और फल के छिलके गीले कचरे में डालें। पैकेजिंग अलग करें।",
    ),
    (
        "paper plastic bottle metal glass cardboard dry प्लास्टिक कागद कागज बोतल बाटली",
        "Keep clean dry materials separate. Confirm acceptance with the local collector.",
        "स्वच्छ सुका कचरा वेगळा ठेवा. स्थानिक संकलकाकडे खात्री करा.",
        "साफ सूखा कचरा अलग रखें। स्थानीय संग्रहकर्ता से पूछें।",
    ),
    (
        "pickup complaint report collection तक्रार शिकायत पिकअप",
        "Choose Service desk, select the bin, describe your request and submit.",
        "सेवा केंद्रात डबा निवडा, तपशील लिहा आणि विनंती पाठवा.",
        "सेवा केंद्र में डिब्बा चुनें, विवरण लिखें और अनुरोध भेजें।",
    ),
    (
        "sanitary diaper सॅनिटरी सैनिटरी",
        "Use separate sanitary collection.",
        "स्वतंत्र सॅनिटरी संकलन वापरा.",
        "अलग सैनिटरी संग्रह का उपयोग करें।",
    ),
]


def answer(q):
    ref = next(
        (
            row[q.lang]
            for row in facts
            if any(k in q.text.lower() for k in row[0].split())
        ),
        None,
    )
    fallback = (
        ref
        or [
            "",
            "Ask campus staff about this item.",
            "या वस्तूबद्दल परिसरातील कर्मचाऱ्यांना विचारा.",
            "इस वस्तु के बारे में परिसर के कर्मचारियों से पूछें।",
        ][q.lang]
    )
    context = ref or " ".join(row[q.lang] for row in facts)
    language = ["", "English", "Marathi", "Hindi"][q.lang]
    try:
        r = httpx.post(
            os.getenv("OLLAMA_URL", "http://127.0.0.1:11434") + "/api/chat",
            trust_env=False,
            timeout=60,
            json=dict(
                model=os.getenv("OLLAMA_MODEL", "qwen2.5:1.5b"),
                stream=False,
                options={
                    "temperature": 0.15,
                    "num_predict": 90,
                    "num_thread": 3,
                    "num_ctx": 1024,
                },
                messages=[
                    {
                        "role": "system",
                        "content": f"You are EcoBot. Reply in one sentence in {language}. Use only the campus guide below. For unrelated or uncertain questions refer to campus staff. Do not invent sites, dates or rules. Guide: {context}",
                    },
                    {"role": "user", "content": q.text},
                ],
            ),
        )
        output = r.raise_for_status().json()["message"]["content"].strip()
        if output:
            return dict(text=output, generated=True, reference=fallback)
    except (httpx.HTTPError, ValueError, KeyError, AttributeError, TypeError):
        pass
    return dict(text=fallback, generated=False, reference=fallback)
