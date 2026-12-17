import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteInfo } from '../data/data';

export default function PrivacyPage() {
  return (
    <div className="bg-[#F2F4F7]">
      <section className="border-b border-[#BFBFBF] bg-[#FFFFFF]">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#000000] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar para Início
          </Link>

          <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#000000]">
            Transparência &amp; Identificação Oficial
          </p>
          <h1 className="mt-1 font-display text-5xl font-extrabold uppercase tracking-tight text-[#000000] sm:text-6xl">
            Política de Privacidade
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-6 border border-[#BFBFBF] bg-[#FFFFFF] p-6 sm:p-10">
          <div className="flex items-start gap-3 border border-[#0B2553]/25 bg-[#F2F4F7] p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#000000]" />
            <p className="text-sm leading-relaxed text-[#000000]">
              A <strong className="text-[#000000]">{siteInfo.brandName}</strong> (CNPJ{' '}
              <strong className="text-[#000000]">{siteInfo.cnpj}</strong>) respeita a
              sua privacidade e trata os dados de atendimento e pedidos em
              conformidade com a LGPD.
            </p>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-[#000000]">
            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#000000]">
                1. Pedidos, Carrinho e Privacidade
              </h2>
              <p className="mt-1.5">
                Os itens adicionados ao carrinho ficam salvos localmente apenas
                no seu navegador para facilitar a escolha de cores, tamanhos e
                quantidades. Nenhum dado de cartão ou cadastro sensível é
                armazenado sem a sua autorização durante a navegação na{' '}
                <strong className="text-[#000000]">Wolf Strong</strong>.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#000000]">
                2. Atendimento via WhatsApp e E-mail
              </h2>
              <p className="mt-1.5">
                O gerador de mensagem da página de contato monta o texto no seu
                próprio navegador e abre diretamente o canal oficial no WhatsApp{' '}
                <strong className="text-[#000000]">
                  {siteInfo.whatsappDisplay}
                </strong>
                . Você também pode entrar em contato pelo e-mail{' '}
                <a
                  href={`mailto:${siteInfo.email}`}
                  className="font-semibold text-[#000000] underline underline-offset-4"
                >
                  {siteInfo.email}
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#000000]">
                3. Identificação do Controlador Oficial
              </h2>
              <ul className="mt-2 space-y-1">
                <li>
                  <strong className="text-[#000000]">Marca:</strong>{' '}
                  {siteInfo.brandName}
                </li>
                <li>
                  <strong className="text-[#000000]">CNPJ:</strong>{' '}
                  {siteInfo.cnpj}
                </li>
                <li>
                  <strong className="text-[#000000]">E-mail oficial:</strong>{' '}
                  {siteInfo.email}
                </li>
                <li>
                  <strong className="text-[#000000]">WhatsApp / Telefone:</strong>{' '}
                  {siteInfo.whatsappDisplay}
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[#BFBFBF] pt-6">
            <Link
              to="/colecao/todos"
              className="inline-flex items-center gap-2 bg-[#0B2553] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#071A3C]"
            >
              Voltar ao Catálogo
            </Link>
            <Link
              to="/contato"
              className="inline-flex items-center gap-2 border border-[#BFBFBF] bg-[#F2F4F7] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#000000] transition-colors hover:border-[#0B2553]"
            >
              Ir para Contato
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
