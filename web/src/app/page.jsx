import { Github, Linkedin, Mail, ExternalLink, Bot, Cpu } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "Extração de Arquivos Western Union",
      description:
        "Automação completa para processamento de faturas, extraindo dados e integrando com sistemas ERP usando OCR e machine learning.",
      technologies: ["Selenium", "Automation Anywhere", "IBM RPA","Web Scraping", "UI Elements"],
      github: "https://github.com/henriquesmoises/invoice-bot",
      demo: "https://invoice-bot-demo.com",
    },
    {
      title: "Taxas de Câmbios Diaria",
      description:
        "Sistema RPA para automatizar todo o processo de onboarding de funcionários, desde criação de contas até envio de documentos.",
      technologies: ["Python", "Selenium", "Power Automate", "APIs"],
      github: "https://github.com/henriquesmoises/hr-automation",
      demo: "https://hr-automation-demo.com",
    },
    {
      title: "Validção Abertura de Conta",
      description:
        "Processo validação de dados de clientes para abertura de contas bancárias, garantindo conformidade regulatória.",
      technologies: ["Python", "Azure Document Inteligent", "Automation Anywhere", "SQL", "OCR"],
      github: "https://github.com/henriquesmoises/financial-dashboard",
      demo: "https://financial-dashboard-demo.com",
    },
    {
      title: "Subscrição Protocolos e Oferta bancarias",
      description:
        "Dashboard automatizado que coleta dados de múltiplas fontes e gera relatórios financeiros em tempo real.",
      technologies: ["Python", "IBM RPA", "Automation Anywhere", "Banka", "SQL", "SOAP"],
      github: "https://github.com/henriquesmoises/financial-dashboard",
      demo: "https://financial-dashboard-demo.com",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-lg border-b border-purple-500/20 sticky top-0 z-50">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-xl font-bold text-white flex items-center">
              <Bot className="mr-2 text-purple-400" size={24} />
              Henriques Moises
            </div>
            <div className="hidden md:flex space-x-8">
              <a
                href="#sobre"
                className="text-gray-300 hover:text-purple-400 transition-all duration-300 hover:scale-105"
              >
                Sobre
              </a>
              <a
                href="#projetos"
                className="text-gray-300 hover:text-purple-400 transition-all duration-300 hover:scale-105"
              >
                Projetos
              </a>
              <a
                href="#contato"
                className="text-gray-300 hover:text-purple-400 transition-all duration-300 hover:scale-105"
              >
                Contato
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="sobre" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-full blur-3xl"></div>
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full mx-auto mb-8 flex items-center justify-center shadow-2xl shadow-purple-500/50 animate-pulse">
            <span className="text-4xl font-bold text-white">HM</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Especialista em RPA
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Desenvolvedor Python especializado em Automação de Processos
            Robóticos. Transformo processos manuais em soluções automatizadas
            eficientes.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30 hover:bg-purple-500/30 transition-all duration-300">
              Python
            </span>
            <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30 hover:bg-purple-500/30 transition-all duration-300">
              IBM RPA
            </span>
            <span className="px-4 py-2 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium border border-blue-500/30 hover:bg-blue-500/30 transition-all duration-300">
              Selenium
            </span>
            <span className="px-4 py-2 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium border border-blue-500/30 hover:bg-blue-500/30 transition-all duration-300">
              Power Automate
            </span>
            <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30 hover:bg-purple-500/30 transition-all duration-300">
              Automation Anywhere
            </span>
            <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30 hover:bg-purple-500/30 transition-all duration-300">
              FORTRA Automate
            </span>
          </div>
          <p className="text-lg text-gray-400 italic">
            "A automação não substitui pessoas, ela liberta pessoas para
            trabalhos mais criativos."
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projetos"
        className="py-20 bg-black/30 px-4 sm:px-6 lg:px-8 relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 to-transparent"></div>
        <div className="max-w-6xl mx-auto relative">
          <h2 className="text-3xl font-bold text-center text-white mb-12 flex items-center justify-center">
            <Cpu className="mr-3 text-purple-400" size={32} />
            Projetos de Automação
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-900/50 backdrop-blur-lg rounded-lg shadow-2xl overflow-hidden hover:shadow-purple-500/25 transition-all duration-500 hover:scale-105 border border-gray-700/50 hover:border-purple-500/50 group"
              >
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-gray-800/80 text-gray-300 rounded text-xs font-medium border border-gray-600/50 hover:border-purple-500/50 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-gray-400 hover:text-white transition-all duration-300 text-sm hover:scale-110"
                    >
                      <Github size={16} className="mr-1" />
                      Código
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-purple-400 hover:text-purple-300 transition-all duration-300 text-sm hover:scale-110"
                    >
                      <ExternalLink size={16} className="mr-1" />
                      Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent"></div>
        <div className="max-w-4xl mx-auto text-center relative">
          <h2 className="text-3xl font-bold text-white mb-8">
            Vamos Automatizar Juntos?
          </h2>
          <p className="text-lg text-gray-300 mb-12">
            Estou sempre aberto a novos projetos de automação e oportunidades
            desafiadoras.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 mb-12">
            <a
              href="mailto:henriques.moises@email.com"
              className="flex items-center text-gray-300 hover:text-purple-400 transition-all duration-300 hover:scale-110"
            >
              <Mail size={20} className="mr-2" />
              henriques@swau.edu
            </a>
            <a
              href="https://github.com/avopi"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-gray-300 hover:text-purple-400 transition-all duration-300 hover:scale-110"
            >
              <Github size={20} className="mr-2" />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/henriques-moises-5393591a2"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-gray-300 hover:text-purple-400 transition-all duration-300 hover:scale-110"
            >
              <Linkedin size={20} className="mr-2" />
              LinkedIn
            </a>
          </div>

          {/* Contact Form */}
          <div className="max-w-md mx-auto">
            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Seu nome"
                  className="w-full px-4 py-3 bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-white placeholder-gray-400 transition-all duration-300"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Seu e-mail"
                  className="w-full px-4 py-3 bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-white placeholder-gray-400 transition-all duration-300"
                />
              </div>
              <div>
                <textarea
                  placeholder="Sua mensagem"
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none text-white placeholder-gray-400 transition-all duration-300"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-6 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 font-medium shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 backdrop-blur-lg border-t border-purple-500/20 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2025 Henriques Moises. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
