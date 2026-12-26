import { Mail, Send } from "lucide-react"
import {
  Social,
  Card,
  CardBody,
  CardTitle,
  Input,
  Select,
  Textarea,
  Button,
} from "@/components/ui"

function Contact() {
  return (
    <div className="w-full flex flex-col gap-6">
      <Card>
        <CardBody className="text-center sm:p-8">
          <CardTitle as="h1" size="xl" className="mb-3">
            Contato
          </CardTitle>
          <p className="text-ink-soft max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Entre em contato conosco para tirar dúvidas, reportar problemas ou enviar
            sugestões sobre o projeto PNCP Fácil.
          </p>
        </CardBody>
      </Card>

      <div className="w-full grid md:grid-cols-2 gap-6">
        <div className="space-y-5">
          <Card>
            <CardBody>
              <CardTitle size="sm" className="mb-5">
                Informações de Contato
              </CardTitle>
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <span className="size-10 shrink-0 inline-flex items-center justify-center rounded-xl bg-surface text-ink-muted">
                    <Mail className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-medium text-ink">E-mail</h3>
                    <p className="text-sm text-ink-faint mt-0.5">
                      everaldoinfortecnico@gmail.com
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-2.5">
                  <h3 className="text-sm font-medium text-ink">Redes Sociais</h3>
                  <Social />
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <p className="text-sm text-ink-soft leading-relaxed text-justify">
                Utilize os meios de contato acima para enviar sua mensagem. O formulário
                ao lado não está completamente funcional. Responderei o mais breve
                possível.
              </p>
            </CardBody>
          </Card>
        </div>

        <Card>
          <CardBody>
            <CardTitle size="sm" className="mb-5">
              Envie sua mensagem
            </CardTitle>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <Input label="Nome" id="name" placeholder="Seu nome completo" />
              <Input
                label="E-mail"
                id="email"
                type="email"
                placeholder="seu@email.com"
              />
              <Select label="Assunto" id="subject" defaultValue="">
                <option value="">Selecione um assunto</option>
                <option value="doubt">Dúvida</option>
                <option value="problem">Reportar problema</option>
                <option value="suggestion">Sugestão</option>
                <option value="other">Outro</option>
              </Select>
              <Textarea
                label="Mensagem"
                id="message"
                placeholder="Escreva sua mensagem..."
                rows={4}
              />
              <Button type="submit" icon={Send}>
                Enviar mensagem
              </Button>
            </form>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}

export default Contact
