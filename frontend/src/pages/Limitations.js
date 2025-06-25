import React from 'react';

function Limitations() {
  return (
    <div className="container" style={{maxWidth:600}}>
      <h2>Limitations of the Project (Detailed)</h2>
      <ol style={{color:'#444',fontSize:'1.05rem',lineHeight:1.7}}>
        <li><b>Dependence on Internet Connectivity:</b> The chatbot is a web-based application that operates in real-time. Without a stable internet connection, users (students or admins) cannot interact with the system. This may restrict its usability in rural or low-network areas, which may still be prevalent in certain institutions.</li>
        <li><b>Limited Domain Knowledge:</b> The chatbot is designed to answer academic and administrative queries within a specific dataset or knowledge base. It does not possess general intelligence. If a student asks something beyond the scope of pre-fed FAQs or trained intents (e.g., philosophical questions or off-topic inquiries), the chatbot may either respond inaccurately or fail to provide any answer.</li>
        <li><b>Initial Training Requirement:</b> The quality of responses is directly dependent on how well the chatbot has been trained. At the initial stage, it might struggle to understand certain variations of phrasing, spelling mistakes, or regional expressions unless explicitly trained with such data. The NLP engine improves over time, but the early accuracy may be moderate.</li>
        <li><b>Language Constraints:</b> Currently, the chatbot is only functional in English. Institutions with regional diversity may find it insufficient unless multilingual capabilities are added. Language barriers can significantly reduce the user experience for non-English-speaking students.</li>
        <li><b>Lack of Voice Interaction:</b> This version of the chatbot only supports text-based interaction. Voice-based commands or text-to-speech functionality, which are especially beneficial for visually impaired students or users with disabilities, are not currently implemented.</li>
        <li><b>Security Vulnerabilities:</b> Although efforts have been made to implement secure login and encrypted communication, advanced threats like SQL injection, XSS attacks, and token hijacking can pose risks unless penetration testing is conducted thoroughly and frequently.</li>
        <li><b>Scalability in High Load Conditions:</b> The current backend infrastructure may handle around 100–150 concurrent users comfortably. However, under peak loads such as during exam results or course registration windows, the chatbot may experience latency or crash without robust horizontal scaling strategies.</li>
        <li><b>User Feedback Dependency:</b> The system improves only when users provide proper feedback on chatbot performance. Without consistent feedback, it becomes difficult to identify misinterpretations or improve the response logic over time.</li>
      </ol>
    </div>
  );
}

export default Limitations; 