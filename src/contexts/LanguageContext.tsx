import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type Language = 'en' | 'ar';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
    isRTL: boolean;
}

const translations: Record<Language, Record<string, string>> = {
    en: {
        // Navbar
        'nav.services': 'Services',
        'nav.about': 'About',
        'nav.portfolio': 'Portfolio',
        'nav.faq': 'FAQ',
        'nav.contact': 'Contact',
        'nav.getStarted': 'Get Started',

        // Hero
        'hero.badge': 'Intelligent Automation Solutions',
        'hero.title1': 'Build Intelligent AI Agents &',
        'hero.title2': 'Transform Your Business',
        'hero.subtitle': 'We design and build custom AI agents, workflow automation systems, and intelligent applications that streamline operations and drive growth—tailored exactly to your unique business needs.',
        'hero.cta1': 'Start Your Project',
        'hero.cta2': 'View Our Work',
        'hero.techLogos': 'Powering Next-Gen AI Solutions',

        // Services
        'services.badge': 'What We Offer',
        'services.title': 'Cutting-Edge AI Solutions',
        'services.subtitle': 'From intelligent agents to complete automation systems, we deliver solutions that transform how you work.',
        'services.ai.title': 'AI Agents Development',
        'services.ai.desc': 'Custom AI agents powered by advanced language models for customer support, sales, and operations.',
        'services.automation.title': 'Workflow Automation',
        'services.automation.desc': 'End-to-end automation of repetitive tasks and business processes using n8n, Make, and custom solutions.',
        'services.web.title': 'Web Development',
        'services.web.desc': 'Modern, responsive web applications built with React, Next.js, and cutting-edge technologies.',
        'services.mobile.title': 'Mobile Apps',
        'services.mobile.desc': 'Cross-platform mobile applications with native performance and beautiful user experiences.',
        'services.consulting.title': 'AI Consulting',
        'services.consulting.desc': 'Strategic guidance on AI implementation, from ideation to deployment and scaling.',
        'services.integration.title': 'System Integration',
        'services.integration.desc': 'Seamlessly connect your tools and platforms with custom API integrations and middleware.',

        // About
        'about.badge': 'About Us',
        'about.title': 'Pioneering AI Excellence',
        'about.desc1': 'At JAHBAZ AI, we combine deep technical expertise with creative innovation to deliver AI solutions that truly make a difference.',
        'about.desc2': 'Our team of passionate engineers and AI specialists work closely with each client to understand their unique challenges and craft tailored solutions that drive real results.',
        'about.projects': 'Innovation',
        'about.satisfaction': 'Transparency',
        'about.uptime': 'Security',
        'about.support': 'Dedication',

        // Portfolio
        'portfolio.badge': 'Our Work',
        'portfolio.title': 'Featured Projects',
        'portfolio.subtitle': 'Explore our recent AI and automation projects that have transformed businesses.',
        'portfolio.viewProject': 'View Project',
        'portfolio.viewAll': 'View All Projects',

        // Projects - English
        'project.tutor.title': 'AI Tutor Platform',
        'project.tutor.desc': 'Transform any PDF into interactive educational experiences with advanced AI technology.',
        'project.tutor.longDesc': 'An intelligent tutoring platform that uses AI to convert PDF documents into interactive learning materials. Features include automated quiz generation, personalized learning paths, and real-time comprehension assessment.',

        'project.doc.title': 'AI Document Processing Platform',
        'project.doc.desc': 'Translate documents across 100+ languages with 20+ analysis & enhancement options.',
        'project.doc.longDesc': 'Enterprise-grade document processing platform powered by AI. Supports multilingual translation, content analysis, summarization, formatting enhancement, and automated document classification across 100+ languages.',

        'project.consumer.title': 'AI Consumer Companion App',
        'project.consumer.desc': 'Mobile app that analyzes product ingredients and provides detailed AI recommendations.',
        'project.consumer.longDesc': 'Cross-platform mobile application that uses computer vision and AI to scan product labels, analyze ingredients, and provide personalized health recommendations based on user preferences and dietary restrictions.',

        'project.queue.title': 'Delti-Q Queue Management',
        'project.queue.desc': 'Smart queue management system with Mobile, QR-Code technology and voice controls.',
        'project.queue.longDesc': 'Innovative queue management solution featuring Mobile app with QR-code based check-in, real-time wait time estimation, voice-controlled interfaces, and comprehensive analytics dashboard for businesses of all sizes.',

        'project.modem.title': 'Modem Configuration AI Agent',
        'project.modem.desc': 'Autonomous AI agent that configures and fixes internet boxes remotely.',
        'project.modem.longDesc': 'An intelligent AI agent designed for ISPs and telecom companies to autonomously diagnose, configure, and repair internet modems and routers. Features self-learning capabilities and remote troubleshooting.',

        'project.studio.title': 'JAHBAZ Studio',
        'project.studio.desc': 'No-code platform for creating and embedding intelligent AI Voice & Chat agents.',
        'project.studio.longDesc': 'A comprehensive SaaS platform empowering businesses to create, customize, and deploy AI agents with both voice and text capabilities. Features include real-time voice interaction, RAG (Retrieval-Augmented Generation) for custom knowledge bases, seamless website embedding, and advanced analytics.',

        // CTA
        'cta.title': 'Ready to Transform Your Business?',
        'cta.subtitle': "Let's discuss how AI can revolutionize your operations.",
        'cta.button': 'Start Your Project',
        'cta.note': '✨ Free consultation • No commitment',

        // FAQ
        'faq.badge': 'FAQ',
        'faq.title': 'Frequently Asked Questions',
        'faq.subtitle': 'Find answers to common questions about our AI services and solutions.',
        'faq.q1': 'What types of AI agents can you build?',
        'faq.a1': 'We specialize in building conversational AI agents for customer support, sales automation, and internal operations. Our agents can handle text and voice interactions, integrate with your existing tools, and learn from interactions to improve over time.',
        'faq.q2': 'How long does it take to develop a custom solution?',
        'faq.a2': 'Project timelines vary significantly based on the solution\'s scope and complexity. We are committed to efficiency and strive to deliver high-quality results within the shortest possible timeframe. During our initial consultation, we will provide a tailored timeline that aligns with your specific requirements and goals.',
        'faq.q3': 'Do you provide ongoing support and maintenance?',
        'faq.a3': 'Absolutely! We offer various support packages including 24/7 monitoring, regular updates, performance optimization, and dedicated technical support. Our team ensures your AI solutions continue to perform optimally.',
        'faq.q4': 'Can you integrate with our existing systems?',
        'faq.a4': 'Yes! We specialize in seamless integrations with CRMs, ERPs, communication platforms, and custom APIs. Our solutions are designed to enhance your existing workflow, not replace it.',
        'faq.q5': 'What makes JAHBAZ AI different from other providers?',
        'faq.a5': "We combine cutting-edge AI technology with a deep understanding of business needs. Our solutions are fully customized, not one-size-fits-all. Plus, we provide comprehensive support and continuously optimize based on real-world performance.",
        'faq.q6': 'How do you ensure data security and privacy?',
        'faq.a6': 'Security is our priority. We implement enterprise-grade encryption, follow GDPR compliance, and can deploy solutions on your own infrastructure if needed. All data handling follows industry best practices.',

        // Contact
        'contact.badge': 'Get In Touch',
        'contact.title': "Let's Build Something Amazing",
        'contact.subtitle': 'Ready to transform your business with AI? Tell us about your project.',
        'contact.description': "Have a project in mind? We'd love to hear about it. Send us a message and we'll get back to you within 24 hours.",
        'contact.emailUs': 'Email Us',
        'contact.quickResponse': 'Quick Response',
        'contact.responsePromise': 'We respond within 24 hours',
        'contact.form.name': 'Name',
        'contact.form.namePlaceholder': 'John Doe',
        'contact.form.email': 'Email',
        'contact.form.company': 'Company',
        'contact.form.optional': '(Optional)',
        'contact.form.companyPlaceholder': 'Your Company',
        'contact.form.message': 'Message',
        'contact.form.messagePlaceholder': 'Tell us about your project...',
        'contact.form.send': 'Send Message',
        'contact.form.sending': 'Sending...',
        'contact.form.sent': 'Message Sent!',
        'contact.form.success': "Thank you! Your message has been sent successfully. We'll be in touch soon.",
        'contact.form.error': 'Something went wrong. Please try again or email us directly.',
        'contact.form.privacy': "By submitting this form, you agree to our privacy policy. We'll never share your information with third parties.",
        'contact.direct': 'Or reach us directly',

        // Footer
        'footer.desc': 'Building intelligent AI solutions that transform businesses.',
        'footer.services': 'Services',
        'footer.company': 'Company',
        'footer.legal': 'Legal',
        'footer.privacy': 'Privacy Policy',
        'footer.terms': 'Terms of Service',
        'footer.rights': 'All rights reserved.',
        'footer.tagline': 'Crafted with precision. Powered by AI.',
    },
    ar: {
        // Navbar
        'nav.services': 'الخدمات',
        'nav.about': 'من نحن',
        'nav.portfolio': 'أعمالنا',
        'nav.faq': 'الأسئلة الشائعة',
        'nav.contact': 'تواصل معنا',
        'nav.getStarted': 'ابدأ الآن',

        // Hero
        'hero.badge': 'حلول أتمتة ذكية مدعومة بالذكاء الاصطناعي',
        'hero.title1': 'نطوّر وكلاء ذكاء اصطناعي',
        'hero.title2': 'يُحدثون نقلة نوعية في أعمالك',
        'hero.subtitle': 'نصمّم ونطوّر وكلاء ذكاء اصطناعي مخصصين، وأنظمة أتمتة متقدمة، وتطبيقات ذكية تساعدك على تبسيط العمليات، رفع الكفاءة، وتحقيق نمو مستدام — مصممة خصيصًا لتلبية احتياجات عملك.',
        'hero.cta1': 'ابدأ مشروعك',
        'hero.cta2': 'استعرض أعمالنا',
        'hero.techLogos': 'تقنيات متقدمة تقود حلول الذكاء الاصطناعي',

        // Services
        'services.badge': 'ما نقدّمه',
        'services.title': 'حلول متقدمة بالذكاء الاصطناعي',
        'services.subtitle': 'من وكلاء الذكاء الاصطناعي إلى أنظمة الأتمتة المتكاملة، نبتكر حلولًا تعيد تعريف طريقة عملك.',
        'services.ai.title': 'تطوير وكلاء الذكاء الاصطناعي',
        'services.ai.desc': 'تطوير وكلاء ذكاء اصطناعي مخصصين يعتمدون على نماذج لغوية متقدمة لدعم العملاء، أتمتة المبيعات، وتحسين العمليات التشغيلية.',
        'services.automation.title': 'أتمتة سير العمل',
        'services.automation.desc': 'أتمتة شاملة للمهام المتكررة والعمليات التجارية باستخدام n8n وMake وحلول مصممة حسب احتياجك.',
        'services.web.title': 'تطوير تطبيقات الويب',
        'services.web.desc': 'بناء تطبيقات ويب حديثة وسريعة الاستجابة باستخدام React وNext.js وأحدث التقنيات.',
        'services.mobile.title': 'تطبيقات الجوال',
        'services.mobile.desc': 'تطبيقات جوال متعددة المنصات بأداء عالٍ وتجربة مستخدم سلسة وجذابة.',
        'services.consulting.title': 'استشارات الذكاء الاصطناعي',
        'services.consulting.desc': 'توجيه استراتيجي لتطبيق الذكاء الاصطناعي، بدءًا من الفكرة وحتى الإطلاق والتوسع.',
        'services.integration.title': 'تكامل الأنظمة',
        'services.integration.desc': 'ربط أنظمتك وأدواتك الحالية بسلاسة عبر واجهات برمجة التطبيقات وحلول تكامل مخصصة.',

        // About
        'about.badge': 'من نحن',
        'about.title': 'نقود التميّز في الذكاء الاصطناعي',
        'about.desc1': 'في JAHBAZ AI، نجمع بين الخبرة التقنية العميقة والرؤية الابتكارية لتقديم حلول ذكاء اصطناعي تُحدث أثرًا حقيقيًا في الأعمال.',
        'about.desc2': 'يعمل فريقنا من المهندسين وخبراء الذكاء الاصطناعي عن قرب مع عملائنا لفهم تحدياتهم وصناعة حلول مخصصة تحقق نتائج ملموسة.',
        'about.projects': 'الابتكار',
        'about.satisfaction': 'الشفافية',
        'about.uptime': 'الأمان',
        'about.support': 'الالتزام',

        // Portfolio
        'portfolio.badge': 'أعمالنا',
        'portfolio.title': 'مشاريع مختارة',
        'portfolio.subtitle': 'اطّلع على أحدث مشاريعنا في الذكاء الاصطناعي والأتمتة التي أحدثت تحولًا حقيقيًا في الأعمال.',
        'portfolio.viewProject': 'عرض المشروع',
        'portfolio.viewAll': 'عرض جميع المشاريع',

        // Projects - Arabic
        'project.tutor.title': 'منصة جهبذ المعلم الذكي',
        'project.tutor.desc': 'تحويل ملفات PDF إلى تجارب تعليمية تفاعلية بتقنيات الذكاء الاصطناعي المتقدمة.',
        'project.tutor.longDesc': 'منصة تعليمية ذكية تستخدم الذكاء الاصطناعي لتحويل المستندات إلى مواد تعليمية تفاعلية. تشمل الميزات إنشاء الاختبارات الآلي، ومسارات التعلم المخصصة، وتقييم الفهم في الوقت الفعلي.',

        'project.doc.title': 'منصة معالجة المستندات الذكية',
        'project.doc.desc': 'ترجمة وتحليل المستندات بأكثر من 100 لغة مع أكثر من 20 خياراً للتحليل والتحسين.',
        'project.doc.longDesc': 'منصة مؤسسية لمعالجة المستندات مدعومة بالذكاء الاصطناعي. تدعم الترجمة متعددة اللغات، تحليل المحتوى، التلخيص، تحسين التنسيق، والتصنيف الآلي للمستندات.',

        'project.consumer.title': 'رفيق المستهلك الذكي',
        'project.consumer.desc': 'تطبيق جوال يحلل مكونات المنتجات ويقدم توصيات ذكية مخصصة.',
        'project.consumer.longDesc': 'تطبيق جوال متعدد المنصات يستخدم الرؤية الحاسوبية والذكاء الاصطناعي لمسح ملصقات المنتجات، تحليل المكونات، وتقديم توصيات صحية مخصصة بناءً على تفضيلات المستخدم والقيود الغذائية.',

        'project.queue.title': 'نظام إدارة الطوابير الذكي',
        'project.queue.desc': 'نظام ذكي لإدارة الطوابير مع تقنيات الجوال وQR والأوامر الصوتية.',
        'project.queue.longDesc': 'حل مبتكر لإدارة الطوابير يتميز بتطبيق جوال مع تسجيل دخول عبر رمز الاستجابة السريعة، تقدير وقت الانتظار في الوقت الفعلي، واجهات تحكم صوتية، ولوحة تحليلات شاملة للشركات.',

        'project.modem.title': 'وكيل تهيئة المودم الذكي',
        'project.modem.desc': 'وكيل ذكاء اصطناعي مستقل يقوم بتهيئة وإصلاح أجهزة الإنترنت عن بعد.',
        'project.modem.longDesc': 'وكيل ذكي مصمم لمزودي خدمات الإنترنت وشركات الاتصالات لتشخيص وتهيئة وإصلاح أجهزة المودم والراوتر بشكل مستقل. يتميز بقدرات التعلم الذاتي واستكشاف الأخطاء وإصلاحها عن بعد.',

        'project.studio.title': 'ستوديو جهبذ',
        'project.studio.desc': 'منصة بدون كود لإنشاء وتضمين وكلاء الذكاء الاصطناعي الصوتية والنصية.',
        'project.studio.longDesc': 'منصة SaaS شاملة تمكّن الشركات من إنشاء وتخصيص ونشر وكلاء ذكاء اصطناعي بقدرات صوتية ونصية. تشمل الميزات التفاعل الصوتي في الوقت الفعلي، وقواعد معرفة مخصصة (RAG)، والتضمين السلس في المواقع، والتحليلات المتقدمة.',

        // CTA
        'cta.title': 'هل أنت جاهز للارتقاء بأعمالك؟',
        'cta.subtitle': 'دعنا نناقش كيف يمكن للذكاء الاصطناعي تطوير عملياتك وتحقيق نمو أسرع.',
        'cta.button': 'ابدأ الآن',
        'cta.note': '✨ استشارة مجانية • بدون أي التزام',

        // FAQ
        'faq.badge': 'الأسئلة الشائعة',
        'faq.title': 'أكثر الأسئلة شيوعًا',
        'faq.subtitle': 'إجابات واضحة على أبرز الأسئلة حول خدماتنا وحلول الذكاء الاصطناعي.',
        'faq.q1': 'ما أنواع وكلاء الذكاء الاصطناعي التي تطوّرونها؟',
        'faq.a1': 'نطوّر وكلاء ذكاء اصطناعي محادثيين لدعم العملاء، أتمتة المبيعات، وتحسين العمليات الداخلية. يمكنهم التعامل مع النصوص والصوت، التكامل مع أنظمتك الحالية، والتطوّر بمرور الوقت عبر التعلّم المستمر.',
        'faq.q2': 'كم يستغرق تطوير حل مخصص؟',
        'faq.a2': 'تختلف مدة التنفيذ حسب نطاق وتعقيد المشروع. نحرص على تحقيق أفضل توازن بين السرعة والجودة، وسنقدّم لك جدولًا زمنيًا واضحًا ومخصصًا خلال الاستشارة الأولية.',
        'faq.q3': 'هل توفّرون دعمًا وصيانة مستمرة؟',
        'faq.a3': 'نعم بالتأكيد. نقدّم باقات دعم تشمل المراقبة على مدار الساعة، التحديثات الدورية، تحسين الأداء، ودعمًا فنيًا مخصصًا لضمان استمرارية الأداء بأعلى مستوى.',
        'faq.q4': 'هل يمكن دمج الحلول مع أنظمتنا الحالية؟',
        'faq.a4': 'بالطبع. نحن متخصصون في التكامل السلس مع أنظمة CRM وERP ومنصات التواصل وواجهات برمجة التطبيقات المخصصة، دون التأثير على سير عملك الحالي.',
        'faq.q5': 'ما الذي يميّز JAHBAZ AI عن غيرها؟',
        'faq.a5': 'نقدّم حلولًا مصممة خصيصًا لكل عميل، مدعومة بأحدث تقنيات الذكاء الاصطناعي وفهم عميق لاحتياجات الأعمال، مع دعم مستمر وتحسين متواصل قائم على الأداء الفعلي.',
        'faq.q6': 'كيف تضمنون أمان البيانات والخصوصية؟',
        'faq.a6': 'نضع أمان البيانات في صدارة أولوياتنا من خلال تشفير بمعايير مؤسسية، الالتزام بتشريعات GDPR، وإمكانية النشر على بنيتك التحتية الخاصة عند الحاجة.',

        // Contact
        'contact.badge': 'تواصل معنا',
        'contact.title': 'لنصنع شيئًا استثنائيًا معًا',
        'contact.subtitle': 'هل ترغب في توظيف الذكاء الاصطناعي لتطوير أعمالك؟ حدّثنا عن مشروعك.',
        'contact.description': 'لديك فكرة أو مشروع؟ يسعدنا الاستماع إليك. أرسل لنا رسالة وسنعاود التواصل خلال 24 ساعة.',
        'contact.emailUs': 'راسلنا عبر البريد الإلكتروني',
        'contact.quickResponse': 'استجابة سريعة',
        'contact.responsePromise': 'نرد خلال 24 ساعة',
        'contact.form.name': 'الاسم',
        'contact.form.namePlaceholder': 'الاسم الكامل',
        'contact.form.email': 'البريد الإلكتروني',
        'contact.form.company': 'اسم الشركة',
        'contact.form.optional': '(اختياري)',
        'contact.form.companyPlaceholder': 'اسم شركتك',
        'contact.form.message': 'رسالتك',
        'contact.form.messagePlaceholder': 'حدّثنا عن مشروعك أو فكرتك...',
        'contact.form.send': 'إرسال',
        'contact.form.sending': 'جارٍ الإرسال...',
        'contact.form.sent': 'تم الإرسال بنجاح',
        'contact.form.success': 'شكرًا لتواصلك معنا. سنقوم بالرد عليك في أقرب وقت.',
        'contact.form.error': 'حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى أو التواصل معنا مباشرة.',
        'contact.form.privacy': 'بإرسال هذا النموذج، فإنك توافق على سياسة الخصوصية الخاصة بنا. لن نشارك بياناتك مع أي طرف ثالث.',
        'contact.direct': 'أو تواصل معنا مباشرة',

        // Footer
        'footer.desc': 'نطوّر حلول ذكاء اصطناعي ذكية تدفع الأعمال نحو المستقبل.',
        'footer.services': 'الخدمات',
        'footer.company': 'الشركة',
        'footer.legal': 'الشروط القانونية',
        'footer.privacy': 'سياسة الخصوصية',
        'footer.terms': 'شروط الاستخدام',
        'footer.rights': 'جميع الحقوق محفوظة.',
        'footer.tagline': 'دقة في التنفيذ. قوة في الذكاء الاصطناعي.',
    }

};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguageState] = useState<Language>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('language');
            if (saved === 'ar' || saved === 'en') return saved;
            // Auto-detect from browser
            const browserLang = navigator.language.toLowerCase();
            if (browserLang.startsWith('ar')) return 'ar';
        }
        return 'en';
    });

    const isRTL = language === 'ar';

    useEffect(() => {
        localStorage.setItem('language', language);

        // Update HTML attributes for RTL and lang
        document.documentElement.lang = language;
        document.documentElement.dir = isRTL ? 'rtl' : 'ltr';

        // Update font family for Arabic
        if (isRTL) {
            document.body.style.fontFamily = "'Tajawal', 'Inter', sans-serif";
        } else {
            document.body.style.fontFamily = "'Inter', sans-serif";
        }
    }, [language, isRTL]);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
    };

    const t = (key: string): string => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
