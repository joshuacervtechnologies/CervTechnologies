(function () {
    const translations = {
        "Services": "Servicios",
        "Resources": "Recursos",
        "What's SEO?": "¿Qué es el SEO?",
        "How It Works": "Cómo funciona",
        "FAQs": "Preguntas frecuentes",
        "Explore Solutions": "Explorar soluciones",
        "Let's Talk": "Hablemos",
        "CYBER MONDAY DEAL - $200 off any website build!": "OFERTA DEL CYBER MONDAY: ¡200 $ de descuento en la creación de cualquier página web!",
        "Schedule a call today": "Concierta una llamada hoy mismo",
        "More customers for your service business. We turn local leads into real opportunities.": "Más clientes para tu negocio de servicios. Convertimos los clientes potenciales locales en oportunidades reales.",
        "You focus on running the business. We make sure more people find it. From your website and local SEO to Google ads, we bring the right customers to your door and make it easier for them to choose you.": "Tú te centras en dirigir el negocio. Nosotros nos aseguramos de que más gente lo encuentre. Desde tu página web y el SEO local hasta los anuncios de Google, atraemos a los clientes adecuados hasta tu puerta y les facilitamos la decisión de elegirte.",
        "Get your": "Haz que tu",
        "Heating & AC": "Calefacción y aire acondicionado",
        "Roofing": "Techado",
        "Plumbing": "Fontanería",
        "Auto Repair": "Reparación de automóviles",
        "Construction": "Construcción",
        "Machine Shop": "Taller mecánico",
        "Electrical": "Electricidad",
        "company noticed.": "empresa destaque.",
        "Our marketing approach": "Nuestro enfoque de marketing",
        "Get found. Earn trust. Book more of the right work.": "Haz que te encuentren. Gánate la confianza. Consigue más trabajos adecuados.",
        "Built to bring in better business.": "Diseñado para atraer mejores oportunidades de negocio.",
        "We connect the pieces of your marketing so your next customer can find you, trust you, and book you — without adding more to your plate. Here's what you get with us.": "Conectamos todas las piezas de tu estrategia de marketing para que tu próximo cliente pueda encontrarte, confiar en ti y contratarte, sin que ello suponga una carga adicional para ti. Esto es lo que obtienes con nosotros.",
        "Book a free 20-minute call": "Reserva una llamada gratuita de 20 minutos",
        "Book Better Jobs": "Consigue mejores trabajos",
        "Get in front of people actively looking for your services. Attract quality leads that are likely to convert into customers for your high-margin services.": "Llega a personas que buscan activamente tus servicios. Atrae clientes potenciales de calidad con altas probabilidades de convertirse en clientes para tus servicios de alto margen.",
        "Gain Market Share": "Gana cuota de mercado",
        "We mine search data for the keywords, services, and locations that signal real buying intent — so you capture high-value leads before your competitors do.": "Analizamos los datos de búsqueda para identificar las palabras clave, los servicios y las ubicaciones que indican una intención de compra real, para que puedas captar clientes potenciales de alto valor antes que tus competidores.",
        "Stand Out In Local Search": "Destaca en las búsquedas locales",
        "Be the obvious choice for local searchers on Google. We structure your website for stronger SEO and Google Business Profile around the services and areas that fit your business.": "Sé la opción obvia para quienes buscan en Google a nivel local. Estructuramos tu página web para mejorar el SEO y tu Perfil de Empresa en Google en torno a los servicios y las zonas que mejor se adaptan a tu negocio.",
        "Wait, what's SEO?": "Un momento, ¿qué es el SEO?",
        "Reviews on Autopilot": "Reseñas en piloto automático",
        "We respond to every customer inquiry and review automatically. All you do is check a text, then review and approve the reply we've drafted for you.": "Respondemos automáticamente a todas las consultas y reseñas de los clientes. Lo único que tienes que hacer es revisar un borrador y, a continuación, revisar y aprobar la respuesta que hemos redactado para ti.",
        "Effective Ad Campaigns": "Campañas publicitarias eficaces",
        "Get more from every advertising dollar. We monitor and refine your campaigns to reach the right audience, cut wasted spend, and generate inquiries that actually matter.": "Saca más partido a cada dólar invertido en publicidad. Supervisamos y optimizamos tus campañas para llegar al público adecuado, reducir el gasto innecesario y generar consultas que realmente importan.",
        "Analytics Reporting": "Informes analíticos",
        "See exactly where your leads come from, how your campaigns perform, and what each opportunity costs. Clear reporting, every month.": "Descubre exactamente de dónde proceden tus clientes potenciales, cuál es el rendimiento de tus campañas y cuál es el coste de cada oportunidad. Informes claros, cada mes.",
        "Our Services": "Nuestros servicios",
        "Website Development": "Desarrollo web",
        "AI Automation": "Automatización mediante IA",
        "Local SEO": "SEO local",
        "Social Media Marketing": "Marketing en redes sociales",
        "Google / Meta Ad Campaigns": "Campañas publicitarias en Google y Meta",
        "Google and Meta Ad Campaigns": "Campañas publicitarias en Google y Meta",
        "Local Service Ads": "Anuncios de servicios locales",
        "Mobile App Development": "Desarrollo de aplicaciones móviles",
        "Google Business Profile Optimization": "Optimización del Perfil de Empresa en Google",
        "Your website is the first impression customers have of your business.  Every website we deliver is unique and is built to load quickly, capture your customer’s attention, and convert sales We don’t use page builders, plugins, or themes that could slow your pages down. The code, data, and domain are all yours. Your page is also optimized not just for desktop, but for mobile as well. Similarweb finds that about 65% of global web traffic comes from mobile users.": "Tu página web es la primera impresión que los clientes tienen de tu negocio. Cada página web que creamos es única y está diseñada para cargarse rápidamente, captar la atención de tus clientes y generar ventas. No utilizamos creadores de páginas, plugins ni plantillas que puedan ralentizar tus páginas. El código, los datos y el dominio son todos tuyos. Además, tu página está optimizada no solo para ordenadores de sobremesa, sino también para dispositivos móviles. Según Similarweb, alrededor del 65 % del tráfico web mundial procede de usuarios de dispositivos móviles.",
        "How much time does your business spend on repetitive tasks that could be handled automatically? We find opportunities to simplify your workflow, connect the tools you already use, and build AI-powered solutions that handle time-consuming processes. Spend less time on manual work, reduce unnecessary steps, and give your team more time to focus on growing the business.": "¿Cuánto tiempo dedica tu empresa a tareas repetitivas que podrían gestionarse de forma automática? Buscamos oportunidades para simplificar tu flujo de trabajo, conectar las herramientas que ya utilizas y crear soluciones basadas en IA que se encarguen de los procesos que requieren mucho tiempo. Dedica menos tiempo al trabajo manual, reduce los pasos innecesarios y da a tu equipo más tiempo para centrarse en el crecimiento del negocio.",
        "We improve your local search visibility through targeted keywords, location-specific content, service pages, and website optimization. Whether someone is looking for an HVAC technician, an auto repair shop, or a contractor nearby, we help put your business in front of the people most likely to become customers.": "Mejoramos tu visibilidad en las búsquedas locales mediante palabras clave específicas, contenido adaptado a la ubicación, páginas de servicios y optimización de la página web. Tanto si alguien busca un técnico de climatización, un taller de reparación de coches o un contratista en las cercanías, te ayudamos a que tu empresa aparezca ante las personas con más probabilidades de convertirse en clientes.",
        "Did you know that social media advertising generates an average return on investment of 528%? We set the strategy- bring an idea to life, target the right audience, and make the most of your budget. With 73% of consumers saying they’ll switch to a competitor if a business is unresponsive on social media, it’s important to stay active in posting photos / videos and engaging with customers. Learn more about how we can strengthen your social media presence.": "¿Sabías que la publicidad en redes sociales genera un retorno de la inversión medio del 528 %? Nosotros nos encargamos de la estrategia: damos vida a una idea, nos dirigimos al público adecuado y sacamos el máximo partido a tu presupuesto. Dado que el 73 % de los consumidores afirma que se pasaría a la competencia si una empresa no responde en las redes sociales, es importante mantenerse activo publicando fotos y vídeos e interactuando con los clientes. Descubre cómo podemos reforzar tu presencia en las redes sociales.",
        "Want to reach more potential customers without wasting your advertising budget? We build and manage targeted Google and Meta ad campaigns that put your business in front of the right audience. From creating compelling ads to monitoring performance and adjusting targeting, we focus on making every dollar work toward generating more calls, inquiries, and customers.": "¿Quieres llegar a más clientes potenciales sin malgastar tu presupuesto publicitario? Creamos y gestionamos campañas publicitarias segmentadas en Google y Meta que sitúan a tu empresa ante el público adecuado. Desde la creación de anuncios atractivos hasta el seguimiento del rendimiento y el ajuste de la segmentación, nos centramos en aprovechar cada dólar para generar más llamadas, consultas y clientes.",
        "When someone needs a service right away, you want your business to be one of the first they see. Google Local Services Ads put your business in front of customers actively searching for services in your area. Unlike standard Google Ads, you only pay when a customer calls, texts, or schedules service with you. We build the strategy and monitor leads to win you more business and your time back.": "Cuando alguien necesita un servicio de inmediato, quieres que tu negocio sea uno de los primeros que vea. Los anuncios de servicios locales de Google muestran tu negocio a los clientes que buscan activamente servicios en tu zona. A diferencia de los anuncios estándar de Google Ads, solo pagas cuando un cliente te llama, te envía un mensaje de texto o concierta una cita contigo. Desarrollamos la estrategia y hacemos un seguimiento de los clientes potenciales para que consigas más negocio y recuperes tu tiempo.",
        "Need to develop an app without expanding your in-house development team? We provide cross-platform mobile app development and software integration to help bring your projects to life. From building applications that work across iOS and Android to connecting with your existing systems and business software, we provide the development expertise to extend your team's capabilities and deliver solutions built around your organization's needs.": "¿Necesitas desarrollar una aplicación sin ampliar tu equipo de desarrollo interno? Ofrecemos desarrollo de aplicaciones móviles multiplataforma e integración de software para ayudarte a hacer realidad tus proyectos. Desde la creación de aplicaciones compatibles con iOS y Android hasta la conexión con tus sistemas y software empresarial existentes, aportamos nuestra experiencia en desarrollo para ampliar las capacidades de tu equipo y ofrecer soluciones diseñadas en función de las necesidades de tu organización.",
        "Your Google Business Profile plays an important role in how customers discover and evaluate local businesses. We optimize your business information, categories, services, photos, and other profile details to strengthen your local presence. Make it easier for customers to find you, learn what you offer, and get in touch.": "Tu Perfil de Empresa en Google desempeña un papel fundamental en la forma en que los clientes descubren y evalúan los negocios locales. Optimizamos la información de tu empresa, las categorías, los servicios, las fotos y otros detalles del perfil para reforzar tu presencia local. Facilitamos que los clientes te encuentren, conozcan lo que ofreces y se pongan en contacto contigo.",
        "What you get with us": "Lo que obtienes con nosotros",
        "Marketing built around your business goals.": "Marketing diseñado en función de tus objetivos empresariales.",
        "Clear reporting and a real person to call.": "Informes claros y una persona real a la que llamar.",
        "Flat monthly pricing with no long-term contracts.": "Tarifa mensual fija sin contratos a largo plazo.",
        "Built by people who have run service crews themselves.": "Creado por personas que han dirigido equipos de servicio por sí mismas.",
        "Local to Central Texas — and we answer the phone.": "Con sede en el centro de Texas — y contestamos al teléfono.",
        "A simple four-step path from first call to measurable growth — designed to fit around your schedule, not the other way around.": "Un sencillo proceso de cuatro pasos, desde la primera llamada hasta un crecimiento cuantificable, diseñado para adaptarse a tu agenda, y no al revés.",
        "Our four-step process": "Nuestro proceso de cuatro pasos",
        "Talk With Us": "Habla con nosotros",
        "Tell us about your business, what the current situation is, what your needs are and your budget. We won’t keep you for more than 20 minutes - we use this info to build a package that works best for you.": "Cuéntanos cómo es tu negocio, cuál es la situación actual, cuáles son tus necesidades y cuál es tu presupuesto. No te ocuparemos más de 20 minutos; utilizaremos esta información para diseñar el paquete que mejor se adapte a ti.",
        "Evaluation": "Evaluación",
        "We get back to you in about a week with clear pricing options, estimated lead times, and the best possible baseline solution to start bringing immediate results.": "Nos pondremos en contacto contigo en aproximadamente una semana con opciones de precios claras, plazos de entrega estimados y la mejor solución básica posible para empezar a obtener resultados inmediatos.",
        "Delivery": "Puesta en marcha",
        "Your new system goes live — site, automations, and campaigns — with clear milestones and no downtime.": "Tu nuevo sistema entra en funcionamiento —página web, automatizaciones y campañas— con hitos claros y sin tiempo de inactividad.",
        "Grow": "Crecimiento",
        "Monthly reviews, new tests, and reporting you can read. The system compounds as we learn.": "Revisiones mensuales, nuevas pruebas e informes fáciles de entender. El sistema se va perfeccionando a medida que aprendemos.",
        "Most clients see their first new leads within 30 days of launch. Timelines depend on scope, but you will always know what is next.": "La mayoría de los clientes obtienen sus primeros clientes potenciales nuevos en los 30 días siguientes al lanzamiento. Los plazos dependen del alcance del proyecto, pero siempre sabrás cuál es el siguiente paso.",
        "\"Lizbeth was knowledgable, super friendly, and easy to work with. The website came out great and the process was very quick.\"": "«Lizbeth demostraba tener muchos conocimientos, era muy simpática y fue muy fácil trabajar con ella. La página web ha quedado genial y el proceso fue muy rápido».",
        "\"They've been very helpful with getting my website set up and have done a good job with marketing my business. Thanks guys.\"": "«Me han ayudado mucho a poner en marcha mi página web y han hecho un buen trabajo promocionando mi negocio. Gracias, chicos».",
        "We've had a great experience working with Lizbeth and her team. Our website and analysis tools work perfectly!": "Hemos tenido una experiencia estupenda trabajando con Lizbeth y su equipo. ¡Nuestra página web y nuestras herramientas de análisis funcionan a la perfección!",
        "Frequently Asked Questions": "Preguntas frecuentes",
        "How much does a website cost?": "¿Cuánto cuesta una página web?",
        "A typical website build or redesign starts at $699, which is 60% lower than the average cost for a starter website at other agencies. Thanks to our proprietary technology, we offer highly competitive pricing without sacrificing quality. This comes with basic SEO and website architecture, with plenty of options for additional features. Don’t worry, you aren’t restricted to some sort of fixed package, we deliver you just what you need.": "La creación o el rediseño de una página web típica tiene un precio a partir de 699 $, lo que supone un 60 % menos que el coste medio de una página web básica en otras agencias. Gracias a nuestra tecnología propia, ofrecemos precios muy competitivos sin sacrificar la calidad. Esto incluye SEO básico y la arquitectura de la página web, con numerosas opciones de funciones adicionales. No te preocupes, no estás limitado a ningún tipo de paquete fijo; te ofrecemos justo lo que necesitas.",
        "Do I need a new website to work with you?": "¿Necesito una página web nueva para trabajar con vosotros?",
        "No. We start with an audit. If your current site converts well, we keep it and build around it. If it is holding you back, we will tell you plainly and show you what a rebuild would cost.": "No. Empezamos con una auditoría. Si tu página actual genera buenas conversiones, la mantenemos y trabajamos a partir de ella. Si te está frenando, te lo diremos sin rodeos y te mostraremos cuánto costaría rediseñarla.",
        "What does \"AI automation\" actually mean for my business?": "¿Qué significa realmente la «automatización mediante IA» para mi negocio?",
        "It means missed calls get a text back in seconds, quote requests get answered immediately, and appointment reminders go out without anyone on your team thinking about it.": "Significa que las llamadas perdidas reciben un mensaje de texto en cuestión de segundos, que las solicitudes de presupuesto se responden de inmediato y que se envían recordatorios de citas sin que nadie de tu equipo tenga que preocuparse por ello.",
        "Are there long-term contracts?": "¿Hay contratos a largo plazo?",
        "No. We work month to month. If we are not earning the retainer, you should not be paying it.": "No. Trabajamos mes a mes. Si no nos ganamos los honorarios fijos, no deberías pagarlos.",
        "What is SEO and can it help small businesses?": "¿Qué es el SEO y puede ayudar a las pequeñas empresas?",
        "SEO stands for search engine optimization. It’s a way of tuning your website that makes it easier to rank high in search results and be more easily discovered by customers who need your service. Search engines consider your website’s structure, content, and technical health- all of which we optimize so that your business reaches the right customers. If your website has strong SEO, it’s much more likely to rank higher than a competitor whose site may be less SEO optimized. About 2 in every 3 businesses have had some kind of SEO work done. More about SEO.": "SEO son las siglas de «optimización para motores de búsqueda». Es una forma de ajustar tu página web para que sea más fácil posicionarse en los primeros puestos de los resultados de búsqueda y que los clientes que necesitan tu servicio te encuentren más fácilmente. Los motores de búsqueda tienen en cuenta la estructura, el contenido y el estado técnico de tu página web; nosotros optimizamos todos estos aspectos para que tu empresa llegue a los clientes adecuados. Si tu página web cuenta con un buen SEO, es mucho más probable que ocupe una posición más alta que la de un competidor cuya página esté menos optimizada para los motores de búsqueda. Aproximadamente 2 de cada 3 empresas han realizado algún tipo de trabajo de SEO. Más información sobre el SEO.",
        "What do I actually get each month?": "¿Qué recibo realmente cada mes?",
        "A live dashboard of leads, booked jobs, and cost per job, plus a short monthly review call where we walk through what changed and what we are testing next.": "Un panel de control en tiempo real con clientes potenciales, trabajos contratados y el coste por trabajo, además de una breve llamada mensual de revisión en la que repasamos qué ha cambiado y qué vamos a probar a continuación.",
        "Ready to grow your business?": "¿Listo para hacer crecer tu negocio?",
        "Tell us a little about your goals. We'll get back to you to talk through the next steps.": "Cuéntanos un poco sobre tus objetivos. Nos pondremos en contacto contigo para hablar de los próximos pasos.",
        "Name": "Nombre",
        "Email": "Correo electrónico",
        "Business name": "Nombre de la empresa",
        "(optional)": "(opcional)",
        "How can we help?": "¿En qué podemos ayudarte?",
        "Send Message": "Enviar mensaje",
        "Quick Links": "Enlaces rápidos",
        "Contact Us": "Contáctanos",
        "Websites, SEO marketing, social media management, and paid media ad campaigns to help keep our customers growing.": "Páginas web, marketing SEO, gestión de redes sociales y campañas publicitarias en medios de pago para ayudar a nuestros clientes a seguir creciendo.",
        "Websites, SEO marketing, social media, and paid media ad campaigns to help keep our customers growing.": "Páginas web, marketing SEO, redes sociales y campañas publicitarias en medios de pago para ayudar a nuestros clientes a seguir creciendo.",
        "Email: info@cervtechnologies.com": "Correo electrónico: info@cervtechnologies.com",
        "Phone: (512)-677-5838": "Teléfono: (512)-677-5838",
        "2026 CERV Technologies. All rights reserved.": "2026 CERV Technologies. Todos los derechos reservados.",
        "Home": "Inicio",
        "/ Resources / SEO": "/ Recursos / SEO",
        "SEO for small businesses": "SEO para pequeñas empresas",
        "What Is SEO? And Why Does Your Business Need It?": "¿Qué es el SEO? ¿Y por qué lo necesita tu empresa?",
        "Imagine someone in your area searching for a service your business offers. They're ready to make a purchase, have a problem that needs fixing, and are actively looking for someone to help.": "Imagina que alguien de tu zona busca un servicio que ofrece tu empresa. Está listo para realizar una compra, tiene un problema que necesita solucionar y está buscando activamente a alguien que le ayude.",
        "But there's one problem: they find your competitor instead.": "Pero hay un problema: en su lugar, encuentra a tu competidor.",
        "Your business might offer better service, more competitive pricing, or years of experience, but none of that matters much if potential customers can't find you online.": "Puede que tu empresa ofrezca un mejor servicio, precios más competitivos o años de experiencia, pero nada de eso importa mucho si los clientes potenciales no pueden encontrarte en Internet.",
        "And that's where SEO comes in.": "Y ahí es donde entra en juego el SEO.",
        "What Is SEO?": "¿Qué es el SEO?",
        "SEO stands for Search Engine Optimization. It's the process of improving your website and online presence so search engines like Google can better understand your business and show it to people searching for the products or services you offer.": "SEO son las siglas de «Search Engine Optimization» (optimización para motores de búsqueda). Es el proceso de mejorar tu sitio web y tu presencia en Internet para que los motores de búsqueda, como Google, puedan comprender mejor tu negocio y mostrarlo a las personas que buscan los productos o servicios que ofreces.",
        "Think of Google as a directory with millions of businesses competing for attention. SEO helps Google understand what your business does, where you operate, and which searches your website is relevant to.": "Piensa en Google como un directorio con millones de empresas que compiten por llamar la atención. El SEO ayuda a Google a comprender a qué se dedica tu empresa, dónde operas y para qué búsquedas es relevante tu página web.",
        "For example, if you own an HVAC company in Austin, you want your business to appear when someone searches for air conditioning repair, furnace installation, or other services you provide.": "Por ejemplo, si tienes una empresa de climatización en Austin, querrás que tu negocio aparezca cuando alguien busque «reparación de aire acondicionado», «instalación de calderas» u otros servicios que ofrezcas.",
        "The goal isn't simply to get more website visitors. It's to attract people who are actually looking for what you sell.": "El objetivo no es simplemente conseguir más visitantes en tu página web, sino atraer a personas que realmente estén buscando lo que vendes.",
        "Why Isn't My Business Showing Up on Google?": "¿Por qué no aparece mi negocio en Google?",
        "Having a website doesn't automatically mean customers will find it.": "Tener una página web no significa automáticamente que los clientes la vayan a encontrar.",
        "Google needs to understand your website before it can determine when your business is relevant to a search. If your pages don't clearly explain your services, your website has technical issues, or your local business information is incomplete, you could be missing opportunities to appear in search results.": "Google necesita comprender tu página web antes de poder determinar cuándo tu negocio es relevante para una búsqueda. Si tus páginas no explican claramente tus servicios, tu página web tiene problemas técnicos o la información de tu negocio local está incompleta, podrías estar perdiendo oportunidades de aparecer en los resultados de búsqueda.",
        "Meanwhile, competitors with a stronger online presence may be capturing the customers you're missing.": "Mientras tanto, los competidores con una mayor presencia en línea podrían estar captando a los clientes que tú estás dejando escapar.",
        "The frustrating part? You don't necessarily need a better business than your competitors to win those customers. Sometimes, you just need to make it easier for people to find you.": "¿Lo más frustrante? No necesitas necesariamente tener un negocio mejor que el de tus competidores para ganar esos clientes. A veces, solo tienes que facilitar que la gente te encuentre.",
        "How Can SEO Help Bring More Customers to Your Business?": "¿Cómo puede el SEO ayudarte a atraer más clientes a tu negocio?",
        "SEO helps connect your business with people who are already searching for what you offer.": "El SEO ayuda a conectar tu negocio con personas que ya están buscando lo que ofreces.",
        "Rather than trying to convince someone they need a service, you're positioning your business in front of people who are actively looking for it.": "En lugar de intentar convencer a alguien de que necesita un servicio, estás posicionando tu negocio ante personas que lo están buscando activamente.",
        "This starts with understanding what your potential customers are searching for and making sure your online presence addresses those needs.": "Esto empieza por comprender qué buscan tus clientes potenciales y asegurarte de que tu presencia en línea responda a esas necesidades.",
        "Targeting the right searches": "Orientarse a las búsquedas adecuadas",
        "Your website should reflect the actual services customers are looking for. A plumbing company, for example, benefits from having dedicated pages for drain cleaning, water heater repair, and emergency plumbing instead of relying on one generic services page.": "Tu página web debe reflejar los servicios concretos que buscan los clientes. Una empresa de fontanería, por ejemplo, se beneficia de contar con páginas específicas para la limpieza de desagües, la reparación de calentadores de agua y la fontanería de emergencia, en lugar de limitarse a una única página genérica de servicios.",
        "Improving your Google Business Profile": "Mejorar tu Perfil de Empresa en Google",
        "For businesses that serve a specific area, your Google Business Profile plays an important role in local visibility. Keeping business hours, service areas, contact information, photos, and services updated helps customers understand what you offer and how to reach you.": "Para las empresas que prestan servicio en una zona concreta, su Perfil de Empresa en Google desempeña un papel importante en la visibilidad local. Mantener actualizados el horario comercial, las zonas de servicio, la información de contacto, las fotos y los servicios ayuda a los clientes a comprender qué ofreces y cómo ponerse en contacto contigo.",
        "Making your website easier to find": "Hacer que tu sitio web sea más fácil de encontrar",
        "Your website needs more than attractive photos and a contact form. Its page titles, headings, content, internal links, and technical structure all help search engines understand what each page is about. We work on these elements to help businesses become more relevant to the searches that matter.": "Tu sitio web necesita algo más que fotos atractivas y un formulario de contacto. Los títulos de las páginas, los encabezados, el contenido, los enlaces internos y la estructura técnica ayudan a los motores de búsqueda a comprender de qué trata cada página. Trabajamos en estos elementos para ayudar a las empresas a ser más relevantes en las búsquedas que realmente importan.",
        "Building trust with potential customers": "Generar confianza entre los clientes potenciales",
        "Customer reviews, helpful information, professional website design, and consistent business details all contribute to how people perceive your business. Getting someone to click on your website is only half the battle. You also need to give them a reason to contact you.": "Las opiniones de los clientes, la información útil, el diseño profesional de la página web y la coherencia en los datos de la empresa contribuyen a la percepción que la gente tiene de tu negocio. Conseguir que alguien haga clic en tu página web es solo la mitad del camino. También tienes que darles una razón para ponerse en contacto contigo.",
        "Is It Hard to Rank High on Google?": "¿Es difícil posicionarse bien en Google?",
        "It can be, but it's not as mysterious as it might seem.": "Puede serlo, pero no es tan misterioso como podría parecer.",
        "Google considers many factors when determining which pages appear in search results. Your competitors, the relevance of your website, your local presence, and the quality of your content can all influence where you appear.": "Google tiene en cuenta muchos factores a la hora de determinar qué páginas aparecen en los resultados de búsqueda. Tus competidores, la relevancia de tu página web, tu presencia local y la calidad de tu contenido pueden influir en la posición en la que apareces.",
        "The key is understanding what customers are searching for and making sure your online presence addresses those needs.": "La clave está en comprender qué buscan los clientes y asegurarte de que tu presencia en línea responda a esas necesidades.",
        "For example, we recently helped a customer who was struggling with online visibility. We updated their Google Business Profile to reflect upcoming holiday hours and optimized their website to target high-intent keywords relevant to their services.": "Por ejemplo, recientemente ayudamos a un cliente que tenía problemas de visibilidad en línea. Actualizamos su Perfil de Empresa en Google para reflejar el horario de las próximas fiestas y optimizamos su página web para posicionarla con palabras clave de alta intención relevantes para sus servicios.",
        "The following month, their Google impressions tripled.": "Al mes siguiente, sus impresiones en Google se triplicaron.",
        "That means their business appeared in search results three times as often as the previous month. It was a practical example of how addressing gaps in a business's online presence can improve its visibility.": "Esto significa que su negocio apareció en los resultados de búsqueda tres veces más que el mes anterior. Fue un ejemplo práctico de cómo subsanar las carencias en la presencia online de una empresa puede mejorar su visibilidad.",
        "Of course, SEO results vary depending on your industry, competition, and starting point. It's an ongoing process, not an overnight fix.": "Por supuesto, los resultados del SEO varían en función de tu sector, la competencia y el punto de partida. Se trata de un proceso continuo, no de una solución de la noche a la mañana.",
        "Is SEO Worth It for Small Businesses?": "¿Merece la pena el SEO para las pequeñas empresas?",
        "For many small businesses, absolutely.": "Para muchas pequeñas empresas, sin duda alguna.",
        "Think about how much you spend trying to get new customers. Whether it's advertising, networking, referrals, or traditional marketing, finding consistent business takes time and money.": "Piensa en cuánto gastas intentando captar nuevos clientes. Ya sea en publicidad, en establecer contactos, en recomendaciones o en marketing tradicional, conseguir clientes de forma constante requiere tiempo y dinero.",
        "SEO gives you another way to generate opportunities by helping customers find your business while they're actively searching for your services.": "El SEO te ofrece otra forma de generar oportunidades, ya que ayuda a los clientes a encontrar tu empresa mientras buscan activamente tus servicios.",
        "Unlike paid advertising, where visibility generally stops when your budget runs out, organic search visibility can continue generating website visits and inquiries over time.": "A diferencia de la publicidad de pago, en la que la visibilidad suele desaparecer cuando se agota el presupuesto, la visibilidad en los resultados de búsqueda orgánicos puede seguir generando visitas al sitio web y consultas a lo largo del tiempo.",
        "That doesn't mean SEO is free or that paid advertising should be avoided. It means you're investing in an online presence that can become more valuable as your business grows.": "Eso no significa que el SEO sea gratuito ni que haya que evitar la publicidad de pago. Significa que estás invirtiendo en una presencia online que puede adquirir mayor valor a medida que tu negocio crezca.",
        "The important thing is to focus on searches that bring potential customers, not just traffic for the sake of traffic.": "Lo importante es centrarse en las búsquedas que atraen a clientes potenciales, no solo en el tráfico por el mero hecho de tenerlo.",
        "Ready to Get Your Business Found?": "¿Listo para que encuentren tu negocio?",
        "You don't need to become an SEO expert to grow your online presence. You just need a strategy that makes it easier for the right customers to find you.": "No hace falta que te conviertas en un experto en SEO para aumentar tu presencia en línea. Solo necesitas una estrategia que facilite que los clientes adecuados te encuentren.",
        "At CERV Technologies, we help service-based businesses improve their visibility through local SEO, website optimization, and professional web design. From building dedicated service pages to improving your Google Business Profile, we handle the work that helps connect your business with potential customers.": "En CERV Technologies, ayudamos a las empresas de servicios a mejorar su visibilidad mediante el SEO local, la optimización de sitios web y el diseño web profesional. Desde la creación de páginas de servicios específicas hasta la mejora de tu Perfil de Empresa en Google, nos encargamos de todo lo necesario para conectar tu negocio con clientes potenciales.",
        "Your business already does the hard work of serving customers. Let us help more people find it.": "Tu empresa ya se encarga de la parte más difícil: atender a los clientes. Déjanos ayudarte a que más gente la encuentre.",
        "Let's make it easier for customers to find you.": "Hagamos que a los clientes les resulte más fácil encontrarte.",
        "CERV Technologies: SEO & Marketing for Service Businesses | Austin, TX": "CERV Technologies: SEO y marketing para empresas de servicios | Austin, TX",
        "Grow your Austin service business with SEO, website design, social media marketing, and paid advertising from CERV Technologies.": "Haz crecer tu empresa de servicios en Austin con el SEO, el diseño web, el marketing en redes sociales y la publicidad de pago de CERV Technologies.",
        "What Is SEO? A Guide for Small Businesses | CERV Technologies": "¿Qué es el SEO? Una guía para pequeñas empresas | CERV Technologies",
        "Learn how SEO helps local service businesses get found by customers searching for their services, and why it matters for small businesses.": "Descubre cómo el SEO ayuda a las empresas locales de servicios a que los clientes que buscan sus servicios las encuentren, y por qué es importante para las pequeñas empresas.",
        "Google Business Profile": "Perfil de Empresa en Google",
        "Home": "Inicio",
        "/ Resources / SEO": "/ Recursos / SEO"
    };

    const attributeTranslations = {
        "CERV Technologies: SEO & Marketing for Service Businesses | Austin, TX": "CERV Technologies: SEO y marketing para empresas de servicios | Austin, TX",
        "Grow your Austin service business with SEO, website design, social media marketing, and paid advertising from CERV Technologies.": "Haz crecer tu empresa de servicios en Austin con el SEO, el diseño web, el marketing en redes sociales y la publicidad de pago de CERV Technologies.",
        "What Is SEO? A Guide for Small Businesses | CERV Technologies": "¿Qué es el SEO? Una guía para pequeñas empresas | CERV Technologies",
        "Learn how SEO helps local service businesses get found by customers searching for their services, and why it matters for small businesses.": "Descubre cómo el SEO ayuda a las empresas locales de servicios a que los clientes que buscan sus servicios las encuentren, y por qué es importante para las pequeñas empresas.",
        "HVAC technician repairing an outdoor unit": "Técnico de climatización reparando una unidad exterior",
        "HVAC condenser unit": "Unidad condensadora de climatización",
        "Roofer working on a house roof": "Techador trabajando en el tejado de una casa",
        "Roofing": "Techado",
        "Plumber inspecting pipes and fittings": "Fontanero inspeccionando tuberías y accesorios",
        "Plumbing": "Fontanería",
        "Mechanic repairing a vehicle": "Mecánico reparando un vehículo",
        "Auto repair": "Reparación de automóviles",
        "Construction": "Construcción",
        "Builder reviewing a house construction project": "Constructor revisando un proyecto de construcción de una vivienda",
        "Machinist operating equipment in a machine shop": "Maquinista manejando maquinaria en un taller mecánico",
        "Machine shop": "Taller mecánico",
        "Electrician inspecting an electrical panel": "Electricista inspeccionando un cuadro eléctrico",
        "Our marketing approach": "Nuestro enfoque de marketing",
        "Our four-step process": "Nuestro proceso de cuatro pasos",
        "Client testimonials": "Testimonios de clientes",
        "What you get with CERV Technologies": "Lo que obtienes con CERV Technologies",
        "Website Development": "Desarrollo web",
        "AI Automation": "Automatización mediante IA",
        "Local SEO": "SEO local",
        "Social Media Marketing": "Marketing en redes sociales",
        "Google and Meta Ad Campaigns": "Campañas publicitarias en Google y Meta",
        "Local Service Ads": "Anuncios de servicios locales",
        "Mobile App Development": "Desarrollo de aplicaciones móviles",
        "Google Business Profile Optimization": "Optimización del Perfil de Empresa en Google",
        "Google Business Profile": "Perfil de Empresa en Google",
        "Home": "Inicio",
        "/ Resources / SEO": "/ Recursos / SEO",
        "Change the page language to Spanish": "Cambiar el idioma de la página a español",
        "Change the page language to English": "Cambiar el idioma de la página a inglés"
    };

    const titleTranslations = {
        "CERV Technologies: SEO & Marketing for Service Businesses | Austin, TX": "CERV Technologies: SEO y marketing para empresas de servicios | Austin, TX",
        "What Is SEO? A Guide for Small Businesses | CERV Technologies": "¿Qué es el SEO? Una guía para pequeñas empresas | CERV Technologies"
    };

    const normalize = function (text) {
        return text.replace(/\s+/g, " ").trim();
    };
    const normalizedTranslations = new Map();
    Object.keys(translations).forEach(function (source) {
        normalizedTranslations.set(normalize(source), translations[source]);
    });

    const button = document.querySelector(".language-toggle");
    if (!button) return;
    const buttonLabel = button.querySelector(".language-toggle-label");

    const originalText = new Map();
    const originalAttributes = [];
    const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let textNode;

    while ((textNode = textWalker.nextNode())) {
        if (textNode.parentElement.closest("script, style, noscript, textarea")) continue;
        const key = normalize(textNode.nodeValue);
        if (normalizedTranslations.has(key)) originalText.set(textNode, textNode.nodeValue);
    }

    document.querySelectorAll("*").forEach(function (element) {
        ["alt", "aria-label", "title", "placeholder"].forEach(function (attribute) {
            const value = element.getAttribute(attribute);
            if (value && attributeTranslations[value]) {
                originalAttributes.push({ element: element, attribute: attribute, value: value });
            }
        });
    });

    let isSpanish = false;
    const setLanguage = function (spanish) {
        isSpanish = spanish;
        originalText.forEach(function (english, node) {
            const key = normalize(english);
            const leading = english.match(/^\s*/)[0];
            const trailing = english.match(/\s*$/)[0];
            node.nodeValue = spanish
                ? leading + normalizedTranslations.get(key) + trailing
                : english;
        });
        originalAttributes.forEach(function (item) {
            item.element.setAttribute(
                item.attribute,
                spanish ? attributeTranslations[item.value] : item.value
            );
        });

        const title = document.title;
        const englishTitle = Object.keys(titleTranslations).find(function (key) {
            return titleTranslations[key] === title;
        }) || title;
        document.title = spanish ? titleTranslations[englishTitle] || englishTitle : englishTitle;

        const description = document.querySelector('meta[name="description"]');
        if (description) {
            const englishDescription = Object.keys(attributeTranslations).find(function (key) {
                return attributeTranslations[key] === description.content;
            }) || description.content;
            description.content = spanish
                ? attributeTranslations[englishDescription] || englishDescription
                : englishDescription;
        }

        document.documentElement.lang = spanish ? "es" : "en";
        buttonLabel.textContent = spanish ? "Ver en inglés" : "Se habla español";
        button.setAttribute("aria-label", spanish
            ? "Cambiar el idioma de la página a inglés"
            : "Change the page language to Spanish");
        button.setAttribute("aria-checked", String(spanish));
    };

    button.addEventListener("click", function () {
        setLanguage(!isSpanish);
    });
})();
