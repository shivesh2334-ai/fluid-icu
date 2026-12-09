
import streamlit as st
import os
from google import genai
from google.genai import types

# --- PAGE CONFIG ---
st.set_page_config(
    page_title="IV Fluid Clinical Guide",
    page_icon="💧",
    layout="wide",
    initial_sidebar_state="expanded",
)

# --- CUSTOM CSS ---
st.markdown("""
<style>
    .fluid-card {
        border-radius: 10px;
        padding: 20px;
        margin-bottom: 20px;
        background-color: white;
        border-left: 5px solid #3b82f6;
        box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }
    .safety-box {
        background-color: #fff1f2;
        border: 2px solid #fecdd3;
        border-radius: 10px;
        padding: 15px;
        color: #9f1239;
    }
    .metric-card {
        background-color: #f8fafc;
        padding: 15px;
        border-radius: 8px;
        border: 1px solid #e2e8f0;
    }
    .stButton>button {
        border-radius: 8px;
    }
</style>
""", unsafe_allow_html=True)

# --- CONSTANTS ---
FLUIDS = [
    {
        "id": "ns",
        "name": "Normal Saline (0.9% NaCl)",
        "short_name": "NS",
        "category": "Crystalloid",
        "tonicity": "Isotonic",
        "contents": ["Na+ 154", "Cl- 154"],
        "uses": ["Shock", "Dehydration", "Vomiting/Diarrhea", "Hyponatremia"],
        "avoids": ["Heart failure", "Renal failure", "Hyperchloremic acidosis"],
        "tip": "Neutral Solution (safe in most emergencies)",
        "color": "#3b82f6"
    },
    {
        "id": "rl",
        "name": "Ringer Lactate",
        "short_name": "RL",
        "category": "Crystalloid",
        "tonicity": "Isotonic",
        "contents": ["Na+", "K+", "Ca2+", "Cl-", "Lactate"],
        "uses": ["Burns", "Trauma", "Surgery", "Acidosis"],
        "avoids": ["Liver failure", "Hyperkalemia"],
        "tip": "Replacement for Losses (trauma/burns)",
        "color": "#14b8a6"
    },
    {
        "id": "d5w",
        "name": "Dextrose 5%",
        "short_name": "D5W",
        "category": "Crystalloid",
        "tonicity": "Isotonic/Hypotonic",
        "contents": ["Glucose (50g/L)"],
        "uses": ["Dehydration", "Hypernatremia", "Hypoglycemia"],
        "avoids": ["Head injury (risk of cerebral edema)"],
        "tip": "\"Brain Swell\" → Avoid in head trauma",
        "color": "#eab308"
    },
    {
        "id": "half_ns",
        "name": "Half Normal Saline (0.45% NaCl)",
        "short_name": "0.45% NS",
        "category": "Crystalloid",
        "tonicity": "Hypotonic",
        "contents": ["Na+ 77", "Cl- 77"],
        "uses": ["Cellular dehydration", "Hypernatremia"],
        "avoids": ["Stroke", "Burns", "Trauma"],
        "tip": "HALF strength → pulls water INTO cells",
        "color": "#fb923c"
    },
    {
        "id": "hyper_saline",
        "name": "Hypertonic Saline (3%)",
        "short_name": "3% NaCl",
        "category": "Crystalloid",
        "tonicity": "Hypertonic",
        "contents": ["High Na+", "High Cl-"],
        "uses": ["Severe hyponatremia", "Cerebral edema"],
        "avoids": ["Renal disease", "Fluid overload"],
        "tip": "\"Brain Saver\" for cerebral edema",
        "color": "#ef4444"
    },
    {
        "id": "albumin",
        "name": "Albumin",
        "category": "Colloid",
        "tonicity": "Isotonic",
        "contents": ["Albumin protein"],
        "uses": ["Burns", "Hypoproteinemia", "Ascites"],
        "avoids": [],
        "tip": "Plasma Expander",
        "color": "#818cf8"
    }
]

SCENARIOS = [
    {"id": "shock", "condition": "Shock / Resuscitation", "recommendations": ["ns", "rl"], "notes": "Goal: Volume expansion."},
    {"id": "burns", "condition": "Burns / Major Trauma", "recommendations": ["rl"], "notes": "RL buffers acidosis and mimics plasma."},
    {"id": "hypernatremia", "condition": "Hypernatremia", "recommendations": ["d5w", "half_ns"], "notes": "Replace free water deficit."},
    {"id": "cerebral_edema", "condition": "Cerebral Edema", "recommendations": ["hyper_saline"], "notes": "Pulls fluid out of cells."},
]

MEMORY_TRICKS = [
    {"title": "Isotonic", "desc": "'I Stay' - Stays in blood vessels (NS, RL).", "icon": "⚓"},
    {"title": "Hypotonic", "desc": "'Hippo' - Cells swell (0.45% NS).", "icon": "🦛"},
    {"title": "Hypertonic", "desc": "Cells shrink (3% Saline).", "icon": "🤏"},
]

SAFETY_PROTOCOL = [
    "Never give D5W in brain injury (worsens edema)",
    "Hypertonic saline requires slow infusion",
    "Monitor electrolytes & urine output hourly",
    "Check osmolarity for peripheral lines"
]

# --- AI CONFIG ---
def get_ai_client():
    api_key = os.environ.get("API_KEY")
    if not api_key:
        return None
    return genai.Client(api_key=api_key)

def generate_ai_response(prompt):
    client = get_ai_client()
    if not client:
        return "API Key not configured."
    
    system_instr = f"""
    You are an expert clinical assistant specializing in IV Fluids.
    DATA: {str(FLUIDS)}
    SAFETY: {str(SAFETY_PROTOCOL)}
    Rules: Be concise. Focus on contraindications. Stick to the provided data.
    """
    
    response = client.models.generate_content(
        model='gemini-3-flash-preview',
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction=system_instr,
            temperature=0.3
        )
    )
    return response.text

# --- APP UI ---
st.sidebar.title("💧 IV Fluid Guide")
nav = st.sidebar.radio("Navigation", ["Fluid Library", "Decision Wizard", "Cheatsheet", "AI Consultant"])

if nav == "Fluid Library":
    st.header("Clinical Fluid Library")
    
    # Crystalloids
    st.subheader("Crystalloids")
    cols = st.columns(3)
    crystalloids = [f for f in FLUIDS if f['category'] == 'Crystalloid']
    for idx, fluid in enumerate(crystalloids):
        with cols[idx % 3]:
            st.markdown(f"""
            <div class="fluid-card" style="border-left-color: {fluid['color']}">
                <h3 style="margin-top:0">{fluid['name']}</h3>
                <p><strong>Tonicity:</strong> {fluid['tonicity']}</p>
                <p><strong>Uses:</strong> {", ".join(fluid['uses'])}</p>
                <p style="color: #ef4444"><strong>Avoid:</strong> {", ".join(fluid['avoids']) if fluid['avoids'] else 'None'}</p>
                <div style="background: #fffbeb; padding: 10px; border-radius: 5px; font-size: 0.9em; margin-top: 10px;">
                    <strong>TIP:</strong> {fluid['tip']}
                </div>
            </div>
            """, unsafe_allow_html=True)

    # Colloids
    st.subheader("Colloids")
    cols = st.columns(3)
    colloids = [f for f in FLUIDS if f['category'] == 'Colloid']
    for idx, fluid in enumerate(colloids):
        with cols[idx % 3]:
            st.markdown(f"""
            <div class="fluid-card" style="border-left-color: {fluid['color']}">
                <h3 style="margin-top:0">{fluid['name']}</h3>
                <p><strong>Uses:</strong> {", ".join(fluid['uses'])}</p>
                <div style="background: #fffbeb; padding: 10px; border-radius: 5px; font-size: 0.9em; margin-top: 10px;">
                    <strong>TIP:</strong> {fluid['tip']}
                </div>
            </div>
            """, unsafe_allow_html=True)

elif nav == "Decision Wizard":
    st.header("Clinical Decision Support")
    st.info("Select a patient scenario to see the recommended fluid choice.")
    
    scenario_names = [s['condition'] for s in SCENARIOS]
    selected_name = st.selectbox("Current Scenario", scenario_names)
    
    scenario = next(s for s in SCENARIOS if s['condition'] == selected_name)
    
    st.divider()
    st.subheader(f"Recommendations for: {selected_name}")
    st.write(f"**Clinical Note:** {scenario['notes']}")
    
    rec_fluids = [f for f in FLUIDS if f['id'] in scenario['recommendations']]
    cols = st.columns(len(rec_fluids))
    for idx, fluid in enumerate(rec_fluids):
        with cols[idx]:
            st.success(f"**{fluid['name']}**")
            st.caption(fluid['tip'])

elif nav == "Cheatsheet":
    st.header("Memory Tricks & Safety")
    
    col1, col2 = st.columns(2)
    with col1:
        st.subheader("Easy Memory Tricks")
        for trick in MEMORY_TRICKS:
            st.markdown(f"""
            <div class="metric-card">
                <span style="font-size: 1.5em">{trick['icon']}</span>
                <strong>{trick['title']}</strong><br/>
                {trick['desc']}
            </div><br/>
            """, unsafe_allow_html=True)
            
    with col2:
        st.subheader("Safety Protocol Box")
        st.markdown('<div class="safety-box">', unsafe_allow_html=True)
        for rule in SAFETY_PROTOCOL:
            st.write(f"⚠️ {rule}")
        st.markdown('</div>', unsafe_allow_html=True)

elif nav == "AI Consultant":
    st.header("AI Clinical Consultant")
    st.caption("Ask questions about fluid management based on clinical guidelines.")
    
    if "messages" not in st.session_state:
        st.session_state.messages = []

    for message in st.session_state.messages:
        with st.chat_message(message["role"]):
            st.markdown(message["content"])

    if prompt := st.chat_input("Ex: Why avoid D5W in head injury?"):
        st.session_state.messages.append({"role": "user", "content": prompt})
        with st.chat_message("user"):
            st.markdown(prompt)

        with st.chat_message("assistant"):
            response = generate_ai_response(prompt)
            st.markdown(response)
        st.session_state.messages.append({"role": "assistant", "content": response})

# Footer
st.sidebar.divider()
st.sidebar.caption("v1.0.0 | Clinical Reference Only")
