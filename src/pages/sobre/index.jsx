import { Zap, BookImage, Clock } from "lucide-react"
import banner from "@/assets/about_banner.png"

function About() {
  const services = [
    {
      title: "Rápido e Eficiente",
      description: "Em poucos cliques você obtém o resultado da sua busca.",
      icon: Zap,
    },
    {
      title: "Fácil de Usar",
      description: "Resultados instantâneos com operação simplificada na plataforma.",
      icon: BookImage,
    },
    {
      title: "Disponível 24/7",
      description: "Serviço sempre disponível e gratuito para informações eficazes e resolutivas.",
      icon: Clock,
    },
  ]

  return (
    <div className="w-full flex flex-col gap-8">
      <section className="bg-card rounded-2xl border border-line/80 shadow-sm p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight mb-6">
          Sobre o projeto
        </h1>
        <div className="flex flex-col-reverse md:flex-row gap-8 items-start">
          <div className="flex-1 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-ink mb-2">
                Origem do Projeto
              </h2>
              <p className="text-ink-soft text-sm sm:text-base leading-relaxed text-justify">
                Este projeto surgiu da necessidade de aumentar a transparência nas
                contratações públicas, tornando as informações mais acessíveis e
                compreensíveis para os cidadãos. Nosso objetivo é simplificar o
                acesso aos dados abertos, permitindo que qualquer pessoa possa
                consultar e entender como os recursos públicos estão sendo
                utilizados.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold text-ink mb-2">
                Fonte dos Dados
              </h2>
              <p className="text-ink-soft text-sm sm:text-base leading-relaxed text-justify">
                Todas as informações disponibilizadas são coletadas diretamente do
                Portal Nacional de Contratações Públicas (PNCP), plataforma oficial
                criada com base na Lei nº 14.133/2021. Esta legislação regulamenta
                os processos licitatórios no Brasil, estabelecendo padrões de
                transparência e eficiência nas compras governamentais.
              </p>
            </div>
          </div>
          <div className="w-full md:w-80 lg:w-96 shrink-0 overflow-hidden rounded-xl border border-line bg-primary-800">
            <img
              src={banner}
              alt="Banner sobre o projeto"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl sm:text-2xl font-bold text-ink tracking-tight mb-5">
          Nossos Serviços
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-card p-6 rounded-2xl border border-line/80 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="size-11 inline-flex items-center justify-center rounded-xl bg-surface text-ink-muted mb-4">
                <service.icon className="size-5" strokeWidth={2} />
              </span>
              <h3 className="text-base font-semibold text-ink mb-1.5">
                {service.title}
              </h3>
              <p className="text-sm text-ink-soft leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About
