import { Fragment, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Download } from "lucide-react";
import MainLayout from "../../../layouts/MainLayout";
import BotaoPixel from "../../../components/BotaoPixel";
import api from "../../../services/api";
import "./AdminUsuarios.css";

function formatarData(dataIso) {
  if (!dataIso) return "—";
  return new Date(dataIso).toLocaleDateString("pt-BR");
}

function AdminUsuarios() {
  const navigate = useNavigate();

  // Id do admin logado — só pra desabilitar as ações numa linha que seria a
  // própria conta dele (o backend já recusa isso, mas evita um clique que
  // só vai voltar com erro).
  const [meuId, setMeuId] = useState(null);
  const [termoBusca, setTermoBusca] = useState("");
  const [pagina, setPagina] = useState(1);
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [processandoId, setProcessandoId] = useState(null);
  const [exportando, setExportando] = useState(false);
  // Linha com a faixa de ações aberta (botão "Gerenciar"); null = nenhuma.
  const [expandidoId, setExpandidoId] = useState(null);

  useEffect(() => {
    api
      .get("/perfil")
      .then((res) => setMeuId(res.data.id))
      .catch(() => {});
  }, []);

  useEffect(() => {
    let ativo = true;
    setCarregando(true);
    setErro("");

    // Só espera (debounce) quando tem termo digitado — trocar de página não
    // precisa de atraso nenhum.
    const timer = setTimeout(
      () => {
        api
          .get("/admin/usuarios", { params: { busca: termoBusca.trim() || undefined, pagina } })
          .then((res) => ativo && setDados(res.data))
          .catch(() => ativo && setErro("Não foi possível carregar os usuários."))
          .finally(() => ativo && setCarregando(false));
      },
      termoBusca ? 350 : 0
    );

    return () => {
      ativo = false;
      clearTimeout(timer);
    };
  }, [termoBusca, pagina]);

  async function alternarRole(usuario) {
    const novoRole = usuario.role === "administrador" ? "jogador" : "administrador";
    const identificacao = usuario.nome || usuario.email;
    const confirmado =
      novoRole === "administrador"
        ? window.confirm(`Tornar "${identificacao}" administrador?`)
        : window.confirm(`Remover o acesso de administrador de "${identificacao}"?`);
    if (!confirmado) return;

    setProcessandoId(usuario.id);
    try {
      await api.put(`/admin/usuarios/${usuario.id}/role`, { role: novoRole });
      setDados((atual) => ({
        ...atual,
        usuarios: atual.usuarios.map((u) => (u.id === usuario.id ? { ...u, role: novoRole } : u)),
      }));
    } catch (err) {
      window.alert(err.response?.data?.erro || "Não foi possível alterar o papel deste usuário.");
    } finally {
      setProcessandoId(null);
    }
  }

  async function alternarAtivo(usuario) {
    const novoAtivo = !usuario.ativo;
    const identificacao = usuario.nome || usuario.email;
    const confirmado = novoAtivo
      ? window.confirm(`Reativar a conta de "${identificacao}"?`)
      : window.confirm(
          `Desativar a conta de "${identificacao}"? Ela deixa de conseguir entrar no sistema até ser reativada.`
        );
    if (!confirmado) return;

    setProcessandoId(usuario.id);
    try {
      await api.put(`/admin/usuarios/${usuario.id}/ativo`, { ativo: novoAtivo });
      setDados((atual) => ({
        ...atual,
        usuarios: atual.usuarios.map((u) => (u.id === usuario.id ? { ...u, ativo: novoAtivo } : u)),
      }));
    } catch (err) {
      window.alert(err.response?.data?.erro || "Não foi possível alterar o status deste usuário.");
    } finally {
      setProcessandoId(null);
    }
  }

  // Bem mais destrutivo que promover/desativar — não tem como desfazer, e
  // some com progresso de verdade (desafios, itens, XP). Por isso o
  // window.confirm de 1 clique das outras ações não basta aqui: exige
  // digitar o nome/e-mail do usuário, igual "type to confirm" de painéis
  // de admin por aí.
  async function resetarProgresso(usuario) {
    const identificacao = usuario.nome || usuario.email;
    const digitado = window.prompt(
      `Isso apaga TODO o progresso de "${identificacao}" — desafios concluídos, itens do inventário, baús abertos e XP. A conta continua existindo, mas o jogo dele volta pro zero. Não tem como desfazer.\n\nDigite o nome ou e-mail dele pra confirmar:`
    );
    if (digitado === null) return; // cancelou

    const digitadoNormalizado = digitado.trim().toLowerCase();
    const confere =
      (usuario.nome && digitadoNormalizado === usuario.nome.toLowerCase()) ||
      (usuario.email && digitadoNormalizado === usuario.email.toLowerCase());
    if (!confere) {
      window.alert("Confirmação não bateu com o nome/e-mail do usuário. Nada foi alterado.");
      return;
    }

    setProcessandoId(usuario.id);
    try {
      const res = await api.post(`/admin/usuarios/${usuario.id}/resetar-progresso`);
      setDados((atual) => ({
        ...atual,
        usuarios: atual.usuarios.map((u) =>
          u.id === usuario.id ? { ...u, xpTotal: res.data.xpTotal } : u
        ),
      }));
      window.alert(`Progresso de "${identificacao}" reiniciado.`);
    } catch (err) {
      window.alert(
        err.response?.data?.erro || "Não foi possível reiniciar o progresso deste usuário."
      );
    } finally {
      setProcessandoId(null);
    }
  }

  // Libera o jogo inteiro pra conta (contas de teste/apresentação): todos os
  // desafios concluídos — portais, minijogos e baús liberados — e todos os
  // itens no inventário, sem dar XP (não mexe no ranking). Não apaga nada;
  // pra voltar atrás, "Reiniciar progresso".
  async function liberarTudo(usuario) {
    const identificacao = usuario.nome || usuario.email;
    const confirmado = window.confirm(
      `Liberar o jogo inteiro para "${identificacao}"?\n\n` +
        "• Todos os desafios ficam concluídos (portais, minijogos e baús liberados)\n" +
        "• Todos os itens do jogo vão para o inventário\n" +
        "• Não dá XP nem moedas (o ranking não muda)\n\n" +
        'Para desfazer, use "Reiniciar progresso".'
    );
    if (!confirmado) return;

    setProcessandoId(usuario.id);
    try {
      const { data } = await api.post(`/admin/usuarios/${usuario.id}/liberar-tudo`);
      window.alert(
        `Jogo liberado para "${identificacao}": ${data.desafiosLiberados} desafio(s) concluído(s) agora ` +
          `(${data.totalDesafios} no jogo) e ${data.itensNovos} item(ns) novo(s) ` +
          `(${data.totalItens} no jogo).`
      );
    } catch (err) {
      window.alert(err.response?.data?.erro || "Não foi possível liberar o jogo para este usuário.");
    } finally {
      setProcessandoId(null);
    }
  }

  // Baixa os mesmos usuários da busca atual como planilha .xlsx. Precisa
  // passar pelo axios (não um <a href> direto) pra ir com o header
  // Authorization — é assim que a rota, protegida por autenticar, aceita a
  // requisição.
  async function exportarXlsx() {
    setExportando(true);
    try {
      const res = await api.get("/admin/usuarios/exportar", {
        params: { busca: termoBusca.trim() || undefined },
        responseType: "blob",
      });

      const url = URL.createObjectURL(res.data);
      const link = document.createElement("a");
      link.href = url;
      link.download = "usuarios.xlsx";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      window.alert("Não foi possível exportar a planilha. Tente novamente.");
    } finally {
      setExportando(false);
    }
  }

  return (
    <MainLayout titulo="Usuários">
      <div className="admin-usuarios">
        <BotaoPixel
          className="admin-usuarios-voltar"
          classeMiolo="admin-usuarios-voltar-miolo"
          onClick={() => navigate("/admin")}
        >
          <i className="hn hn-arrow-left" aria-hidden="true" /> Painel
        </BotaoPixel>

        <div className="admin-usuarios-toolbar">
          <input
            type="text"
            className="admin-usuarios-busca"
            placeholder="Buscar por nome ou e-mail…"
            value={termoBusca}
            onChange={(e) => {
              setTermoBusca(e.target.value);
              setPagina(1);
            }}
          />

          <button
            type="button"
            className="admin-usuarios-exportar"
            onClick={exportarXlsx}
            disabled={exportando}
          >
            {exportando ? (
              "Exportando…"
            ) : (
              <>
                <Download size={14} aria-hidden="true" /> Exportar XLSX
              </>
            )}
          </button>
        </div>

        {carregando ? (
          <p className="admin-usuarios-mensagem">Carregando…</p>
        ) : erro ? (
          <p className="admin-usuarios-mensagem admin-usuarios-mensagem--erro">{erro}</p>
        ) : !dados || dados.usuarios.length === 0 ? (
          <p className="admin-usuarios-mensagem">Nenhum usuário encontrado.</p>
        ) : (
          <>
            <div className="admin-usuarios-tabela-wrap">
              <table className="admin-usuarios-tabela">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>E-mail</th>
                    <th>Papel</th>
                    <th>Status</th>
                    <th>XP</th>
                    <th>Desde</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {dados.usuarios.map((usuario) => {
                    const souEu = usuario.id === meuId;
                    const processando = processandoId === usuario.id;
                    const ehAdmin = usuario.role === "administrador";
                    // Conta dona do sistema: nenhum outro admin pode alterá-la
                    // (o backend também bloqueia — ver admin.service.js::protegerDono)
                    const donoProtegido = usuario.dono && !souEu;
                    const motivoDono = donoProtegido ? "Conta dona do sistema: ninguém pode alterá-la" : undefined;

                    const expandido = expandidoId === usuario.id;

                    return (
                      <Fragment key={usuario.id}>
                        <tr
                          className={`${!usuario.ativo ? "admin-usuarios-linha--inativo" : ""} ${
                            expandido ? "admin-usuarios-linha--expandida" : ""
                          }`}
                        >
                          <td>{usuario.nome || "—"}</td>
                          <td className="admin-usuarios-email">{usuario.email || "—"}</td>
                          <td>
                            <span
                              className={`admin-usuarios-selo ${
                                usuario.dono ? "admin-usuarios-selo--dono" : ehAdmin ? "admin-usuarios-selo--admin" : ""
                              }`}
                            >
                              {usuario.dono ? "Dono" : ehAdmin ? "Admin" : "Jogador"}
                            </span>
                          </td>
                          <td>
                            <span
                              className={`admin-usuarios-selo ${
                                usuario.ativo ? "admin-usuarios-selo--ativo" : "admin-usuarios-selo--inativo"
                              }`}
                            >
                              {usuario.ativo ? "Ativo" : "Desativado"}
                            </span>
                          </td>
                          <td>{usuario.xpTotal}</td>
                          <td>{formatarData(usuario.criadoEm)}</td>
                          <td>
                            <button
                              type="button"
                              className={`admin-usuarios-acao admin-usuarios-gerenciar ${
                                expandido ? "admin-usuarios-gerenciar--aberto" : ""
                              }`}
                              onClick={() => setExpandidoId(expandido ? null : usuario.id)}
                              aria-expanded={expandido}
                              aria-controls={`acoes-usuario-${usuario.id}`}
                            >
                              Gerenciar {expandido ? "▴" : "▾"}
                            </button>
                          </td>
                        </tr>
                        {/* Ações da conta numa faixa abaixo da linha: com todos os
                            botões na própria linha, a coluna empurrava a tabela
                            pra fora da tela no desktop. */}
                        {expandido && (
                        <tr className="admin-usuarios-linha-acoes" id={`acoes-usuario-${usuario.id}`}>
                          <td colSpan={7}>
                            {donoProtegido && (
                              <p className="admin-usuarios-aviso-dono">
                                Esta é a conta dona do sistema: nenhum outro administrador pode alterar o papel,
                                desativar ou mexer no progresso dela.
                              </p>
                            )}
                            <div className="admin-usuarios-acoes-lista">
                              <button
                                type="button"
                                className={`admin-usuarios-acao ${ehAdmin ? "admin-usuarios-acao--perigo" : ""}`}
                                disabled={souEu || donoProtegido || processando}
                                title={souEu ? "Você não pode alterar seu próprio papel" : motivoDono}
                                onClick={() => alternarRole(usuario)}
                              >
                                {ehAdmin ? "Remover administrador" : "Tornar administrador"}
                              </button>
                              <button
                                type="button"
                                className="admin-usuarios-acao admin-usuarios-acao--perigo"
                                disabled={souEu || donoProtegido || processando}
                                title={souEu ? "Você não pode desativar sua própria conta" : motivoDono}
                                onClick={() => alternarAtivo(usuario)}
                              >
                                {usuario.ativo ? "Desativar" : "Reativar"}
                              </button>
                              <button
                                type="button"
                                className="admin-usuarios-acao admin-usuarios-acao--aviso"
                                disabled={donoProtegido || processando}
                                title={motivoDono}
                                onClick={() => resetarProgresso(usuario)}
                              >
                                Reiniciar progresso
                              </button>
                              <button
                                type="button"
                                className="admin-usuarios-acao admin-usuarios-acao--sucesso"
                                disabled={!usuario.ativo || donoProtegido || processando}
                                title={!usuario.ativo ? "Reative a conta antes de liberar o jogo" : motivoDono}
                                onClick={() => liberarTudo(usuario)}
                              >
                                Liberar tudo
                              </button>
                              <button
                                type="button"
                                className="admin-usuarios-acao"
                                onClick={() =>
                                  navigate(
                                    `/admin/login-historico?busca=${encodeURIComponent(usuario.email)}`
                                  )
                                }
                              >
                                Ver logins
                              </button>
                            </div>
                          </td>
                        </tr>
                        )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="admin-usuarios-paginacao">
              <button
                type="button"
                className="admin-usuarios-pagina-botao"
                disabled={pagina <= 1}
                onClick={() => setPagina((p) => p - 1)}
              >
                ‹ Anterior
              </button>
              <span className="admin-usuarios-pagina-texto">
                Página {dados.pagina} de {dados.totalPaginas} • {dados.total} usuário(s)
              </span>
              <button
                type="button"
                className="admin-usuarios-pagina-botao"
                disabled={pagina >= dados.totalPaginas}
                onClick={() => setPagina((p) => p + 1)}
              >
                Próxima ›
              </button>
            </div>
          </>
        )}
      </div>
    </MainLayout>
  );
}

export default AdminUsuarios;
