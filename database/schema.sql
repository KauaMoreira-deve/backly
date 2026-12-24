-- =====================================================================
-- Backly · banco de dados (PostgreSQL 13+)
--
-- Padrão de nomes
--   * Tabelas no singular e com nome simples: cliente, agendamento, envio...
--   * Toda coluna termina com o nome da tabela: nome_cliente, email_cliente.
--   * A chave primária é id_<tabela>  (id_cliente).
--   * A chave estrangeira usa o mesmo nome da chave que ela aponta
--     (id_cliente dentro de agendamento aponta para cliente.id_cliente).
--   * Datas de controle: criado_em_<tabela> e atualizado_em_<tabela>.
--
-- Multiempresa: cada barbearia/salão é uma "empresa". Quase toda tabela
-- tem id_empresa, para os dados de uma empresa nunca aparecerem em outra.
--
-- Ordem das tabelas
--   1. Conta .......... plano, empresa, assinatura, unidade, usuario
--   2. Agenda ......... profissional, servico, profissional_servico,
--                       horario, bloqueio, cliente, agendamento
--   3. WhatsApp ....... whatsapp, mensagem, envio
--   4. Ajustes ........ configuracao
-- =====================================================================


-- =====================================================================
-- 1. CONTA
-- =====================================================================

-- Planos vendidos na landing (Solo, Pro, Rede).
CREATE TABLE plano (
    id_plano                     SMALLSERIAL   PRIMARY KEY,
    nome_plano                   VARCHAR(40)   NOT NULL UNIQUE,
    descricao_plano              VARCHAR(200),
    preco_mensal_plano           NUMERIC(10,2),             -- NULL = "sob consulta"
    limite_profissionais_plano   INTEGER,                   -- NULL = ilimitado
    limite_unidades_plano        INTEGER,                   -- NULL = ilimitado
    limite_recuperacoes_plano    INTEGER,                   -- clientes recuperadas por mês; NULL = ilimitado
    ativo_plano                  BOOLEAN       NOT NULL DEFAULT TRUE
);

-- O negócio que assina a Backly (a barbearia, o salão, a clínica...).
CREATE TABLE empresa (
    id_empresa                   UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    nome_empresa                 VARCHAR(120)  NOT NULL,
    segmento_empresa             VARCHAR(40)   NOT NULL,    -- barbearia, salao, estetica...
    documento_empresa            VARCHAR(14),               -- CPF ou CNPJ, só números
    email_empresa                VARCHAR(120)  NOT NULL,
    telefone_empresa             VARCHAR(13),               -- DDI + DDD + número, só números
    link_empresa                 VARCHAR(60)   NOT NULL UNIQUE, -- backly.com.br/<link_empresa>
    criado_em_empresa            TIMESTAMPTZ   NOT NULL DEFAULT now(),
    atualizado_em_empresa        TIMESTAMPTZ   NOT NULL DEFAULT now()
);

-- Qual plano a empresa paga e em que situação está.
CREATE TABLE assinatura (
    id_assinatura                UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    id_empresa                   UUID          NOT NULL REFERENCES empresa (id_empresa) ON DELETE CASCADE,
    id_plano                     SMALLINT      NOT NULL REFERENCES plano (id_plano),
    ciclo_assinatura             VARCHAR(10)   NOT NULL DEFAULT 'mensal'
                                 CHECK (ciclo_assinatura IN ('mensal', 'anual')),
    status_assinatura            VARCHAR(12)   NOT NULL DEFAULT 'teste'
                                 CHECK (status_assinatura IN ('teste', 'ativa', 'atrasada', 'cancelada')),
    valor_assinatura             NUMERIC(10,2) NOT NULL,    -- valor cobrado (já com desconto anual)
    fim_teste_assinatura         TIMESTAMPTZ,               -- fim dos 14 dias grátis
    proxima_cobranca_assinatura  DATE,
    cancelada_em_assinatura      TIMESTAMPTZ,
    criado_em_assinatura         TIMESTAMPTZ   NOT NULL DEFAULT now(),
    atualizado_em_assinatura     TIMESTAMPTZ   NOT NULL DEFAULT now()
);

-- Endereços da empresa. Planos Solo e Pro têm 1; o plano Rede tem várias.
CREATE TABLE unidade (
    id_unidade                   UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    id_empresa                   UUID          NOT NULL REFERENCES empresa (id_empresa) ON DELETE CASCADE,
    nome_unidade                 VARCHAR(80)   NOT NULL,    -- "Unidade Centro"
    telefone_unidade             VARCHAR(13),
    cep_unidade                  CHAR(8),
    endereco_unidade             VARCHAR(160),
    cidade_unidade               VARCHAR(80),
    estado_unidade               CHAR(2),
    fuso_horario_unidade         VARCHAR(40)   NOT NULL DEFAULT 'America/Sao_Paulo',
    ativo_unidade                BOOLEAN       NOT NULL DEFAULT TRUE,
    criado_em_unidade            TIMESTAMPTZ   NOT NULL DEFAULT now(),
    atualizado_em_unidade        TIMESTAMPTZ   NOT NULL DEFAULT now()
);

-- Quem entra no painel da Backly (login).
CREATE TABLE usuario (
    id_usuario                   UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    id_empresa                   UUID          NOT NULL REFERENCES empresa (id_empresa) ON DELETE CASCADE,
    nome_usuario                 VARCHAR(100)  NOT NULL,
    email_usuario                VARCHAR(120)  NOT NULL UNIQUE,
    senha_usuario                VARCHAR(255)  NOT NULL,    -- só o hash (bcrypt/argon2), nunca a senha
    papel_usuario                VARCHAR(12)   NOT NULL DEFAULT 'dono'
                                 CHECK (papel_usuario IN ('dono', 'gerente', 'profissional')),
    ativo_usuario                BOOLEAN       NOT NULL DEFAULT TRUE,
    ultimo_acesso_usuario        TIMESTAMPTZ,
    criado_em_usuario            TIMESTAMPTZ   NOT NULL DEFAULT now(),
    atualizado_em_usuario        TIMESTAMPTZ   NOT NULL DEFAULT now()
);


-- =====================================================================
-- 2. AGENDA
-- =====================================================================

-- Quem atende (barbeiro, manicure, esteticista...).
-- Pode ter login (id_usuario) ou não.
CREATE TABLE profissional (
    id_profissional              UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    id_empresa                   UUID          NOT NULL REFERENCES empresa (id_empresa) ON DELETE CASCADE,
    id_usuario                   UUID          UNIQUE REFERENCES usuario (id_usuario) ON DELETE SET NULL,
    nome_profissional            VARCHAR(100)  NOT NULL,
    telefone_profissional        VARCHAR(13),
    comissao_profissional        NUMERIC(5,2)  NOT NULL DEFAULT 0
                                 CHECK (comissao_profissional BETWEEN 0 AND 100), -- em %
    cor_profissional             CHAR(7),                   -- cor na agenda, ex.: #0066FF
    ativo_profissional           BOOLEAN       NOT NULL DEFAULT TRUE,
    criado_em_profissional       TIMESTAMPTZ   NOT NULL DEFAULT now(),
    atualizado_em_profissional   TIMESTAMPTZ   NOT NULL DEFAULT now()
);

-- O que a empresa vende (corte, escova, sobrancelha...).
CREATE TABLE servico (
    id_servico                   UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    id_empresa                   UUID          NOT NULL REFERENCES empresa (id_empresa) ON DELETE CASCADE,
    nome_servico                 VARCHAR(80)   NOT NULL,
    descricao_servico            VARCHAR(300),
    duracao_servico              INTEGER       NOT NULL CHECK (duracao_servico > 0), -- em minutos
    preco_servico                NUMERIC(10,2) NOT NULL CHECK (preco_servico >= 0),
    retorno_servico              INTEGER,                   -- dias até a cliente costumar voltar
    ativo_servico                BOOLEAN       NOT NULL DEFAULT TRUE,
    criado_em_servico            TIMESTAMPTZ   NOT NULL DEFAULT now(),
    atualizado_em_servico        TIMESTAMPTZ   NOT NULL DEFAULT now()
);

-- Quais serviços cada profissional faz (ligação muitos-para-muitos).
CREATE TABLE profissional_servico (
    id_profissional              UUID          NOT NULL REFERENCES profissional (id_profissional) ON DELETE CASCADE,
    id_servico                   UUID          NOT NULL REFERENCES servico (id_servico) ON DELETE CASCADE,
    PRIMARY KEY (id_profissional, id_servico)
);

-- Horário de trabalho de cada profissional, por dia da semana e unidade.
CREATE TABLE horario (
    id_horario                   UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    id_profissional              UUID          NOT NULL REFERENCES profissional (id_profissional) ON DELETE CASCADE,
    id_unidade                   UUID          NOT NULL REFERENCES unidade (id_unidade) ON DELETE CASCADE,
    dia_semana_horario           SMALLINT      NOT NULL CHECK (dia_semana_horario BETWEEN 0 AND 6), -- 0 = domingo
    inicio_horario               TIME          NOT NULL,
    fim_horario                  TIME          NOT NULL,
    CHECK (fim_horario > inicio_horario)
);

-- Períodos em que o profissional NÃO atende (folga, almoço, férias).
CREATE TABLE bloqueio (
    id_bloqueio                  UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    id_profissional              UUID          NOT NULL REFERENCES profissional (id_profissional) ON DELETE CASCADE,
    inicio_bloqueio              TIMESTAMPTZ   NOT NULL,
    fim_bloqueio                 TIMESTAMPTZ   NOT NULL,
    motivo_bloqueio              VARCHAR(80),
    criado_em_bloqueio           TIMESTAMPTZ   NOT NULL DEFAULT now(),
    CHECK (fim_bloqueio > inicio_bloqueio)
);

-- Clientes da empresa. Os tamanhos seguem o formulário do front
-- (features/clientes/schema.ts): nome 100, e-mail 120, observações 500.
CREATE TABLE cliente (
    id_cliente                   UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    id_empresa                   UUID          NOT NULL REFERENCES empresa (id_empresa) ON DELETE CASCADE,
    nome_cliente                 VARCHAR(100)  NOT NULL,
    telefone_cliente             VARCHAR(13)   NOT NULL,    -- DDD + número, só números
    email_cliente                VARCHAR(120),
    nascimento_cliente           DATE,
    observacao_cliente           VARCHAR(500),
    origem_cliente               VARCHAR(12)   NOT NULL DEFAULT 'painel'
                                 CHECK (origem_cliente IN ('painel', 'link', 'importacao')),
    -- Recuperação: a Backly aprende de quantos em quantos dias a cliente volta
    retorno_cliente              INTEGER,                   -- intervalo médio de retorno, em dias
    ultima_visita_cliente        TIMESTAMPTZ,
    status_cliente               VARCHAR(12)   NOT NULL DEFAULT 'nova'
                                 CHECK (status_cliente IN ('nova', 'ativa', 'sumida', 'recuperada')),
    -- LGPD: a cliente pode pedir para não receber mais mensagens
    aceita_mensagem_cliente      BOOLEAN       NOT NULL DEFAULT TRUE,
    criado_em_cliente            TIMESTAMPTZ   NOT NULL DEFAULT now(),
    atualizado_em_cliente        TIMESTAMPTZ   NOT NULL DEFAULT now(),
    UNIQUE (id_empresa, telefone_cliente)                   -- mesmo telefone não repete na empresa
);

-- Cada horário marcado na agenda.
CREATE TABLE agendamento (
    id_agendamento               UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    id_empresa                   UUID          NOT NULL REFERENCES empresa (id_empresa) ON DELETE CASCADE,
    id_unidade                   UUID          NOT NULL REFERENCES unidade (id_unidade),
    id_cliente                   UUID          NOT NULL REFERENCES cliente (id_cliente),
    id_profissional              UUID          NOT NULL REFERENCES profissional (id_profissional),
    id_servico                   UUID          NOT NULL REFERENCES servico (id_servico),
    id_envio                     UUID,                      -- convite que trouxe a cliente de volta (FK no fim do arquivo)
    inicio_agendamento           TIMESTAMPTZ   NOT NULL,
    fim_agendamento              TIMESTAMPTZ   NOT NULL,
    valor_agendamento            NUMERIC(10,2) NOT NULL,    -- preço do dia (o do serviço pode mudar depois)
    status_agendamento           VARCHAR(12)   NOT NULL DEFAULT 'agendado'
                                 CHECK (status_agendamento IN ('agendado', 'confirmado', 'concluido', 'faltou', 'cancelado')),
    origem_agendamento           VARCHAR(12)   NOT NULL DEFAULT 'painel'
                                 CHECK (origem_agendamento IN ('painel', 'link', 'convite')),
    observacao_agendamento       VARCHAR(500),
    confirmado_em_agendamento    TIMESTAMPTZ,
    cancelado_em_agendamento     TIMESTAMPTZ,
    criado_em_agendamento        TIMESTAMPTZ   NOT NULL DEFAULT now(),
    atualizado_em_agendamento    TIMESTAMPTZ   NOT NULL DEFAULT now(),
    CHECK (fim_agendamento > inicio_agendamento)
);


-- =====================================================================
-- 3. WHATSAPP
-- =====================================================================

-- Número de WhatsApp conectado em cada unidade.
CREATE TABLE whatsapp (
    id_whatsapp                  UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    id_unidade                   UUID          NOT NULL UNIQUE REFERENCES unidade (id_unidade) ON DELETE CASCADE,
    numero_whatsapp              VARCHAR(13)   NOT NULL,
    status_whatsapp              VARCHAR(14)   NOT NULL DEFAULT 'desconectado'
                                 CHECK (status_whatsapp IN ('conectado', 'desconectado', 'erro')),
    conectado_em_whatsapp        TIMESTAMPTZ,
    criado_em_whatsapp           TIMESTAMPTZ   NOT NULL DEFAULT now(),
    atualizado_em_whatsapp       TIMESTAMPTZ   NOT NULL DEFAULT now()
);

-- Modelos de mensagem que a empresa edita (tela "Mensagens").
-- O texto aceita variáveis: {nome}, {servico}, {dias}, {horarios}, {profissional}.
CREATE TABLE mensagem (
    id_mensagem                  UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    id_empresa                   UUID          NOT NULL REFERENCES empresa (id_empresa) ON DELETE CASCADE,
    tipo_mensagem                VARCHAR(20)   NOT NULL
                                 CHECK (tipo_mensagem IN ('confirmacao', 'lembrete_24h', 'lembrete_2h',
                                                          'convite_retorno', 'pedido_avaliacao')),
    texto_mensagem               VARCHAR(1000) NOT NULL,
    ativo_mensagem               BOOLEAN       NOT NULL DEFAULT TRUE,
    criado_em_mensagem           TIMESTAMPTZ   NOT NULL DEFAULT now(),
    atualizado_em_mensagem       TIMESTAMPTZ   NOT NULL DEFAULT now(),
    UNIQUE (id_empresa, tipo_mensagem)                      -- um modelo de cada tipo por empresa
);

-- Cada mensagem enviada (ou na fila) para uma cliente.
CREATE TABLE envio (
    id_envio                     UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    id_empresa                   UUID          NOT NULL REFERENCES empresa (id_empresa) ON DELETE CASCADE,
    id_cliente                   UUID          NOT NULL REFERENCES cliente (id_cliente) ON DELETE CASCADE,
    id_mensagem                  UUID          REFERENCES mensagem (id_mensagem) ON DELETE SET NULL,
    id_agendamento               UUID          REFERENCES agendamento (id_agendamento) ON DELETE SET NULL, -- lembretes e confirmações
    tipo_envio                   VARCHAR(20)   NOT NULL,    -- copia o tipo do modelo na hora do envio
    texto_envio                  VARCHAR(1000) NOT NULL,    -- texto final, já com as variáveis trocadas
    status_envio                 VARCHAR(12)   NOT NULL DEFAULT 'na_fila'
                                 CHECK (status_envio IN ('na_fila', 'enviado', 'entregue', 'lido', 'respondido', 'falhou')),
    programado_para_envio        TIMESTAMPTZ   NOT NULL,    -- quando deve sair
    enviado_em_envio             TIMESTAMPTZ,
    respondido_em_envio          TIMESTAMPTZ,
    codigo_whatsapp_envio        VARCHAR(100),              -- id da mensagem devolvido pela API do WhatsApp
    erro_envio                   VARCHAR(300),
    criado_em_envio              TIMESTAMPTZ   NOT NULL DEFAULT now()
);

-- Agora que "envio" existe, liga o agendamento ao convite que o gerou.
ALTER TABLE agendamento
    ADD CONSTRAINT agendamento_id_envio_fkey
    FOREIGN KEY (id_envio) REFERENCES envio (id_envio) ON DELETE SET NULL;


-- =====================================================================
-- 4. AJUSTES
-- =====================================================================

-- Regras de envio de cada empresa (uma linha por empresa).
CREATE TABLE configuracao (
    id_empresa                       UUID         PRIMARY KEY REFERENCES empresa (id_empresa) ON DELETE CASCADE,
    fator_inativa_configuracao       NUMERIC(3,1) NOT NULL DEFAULT 1.5,  -- sumida após 1,5× o tempo de costume
    max_convites_configuracao        SMALLINT     NOT NULL DEFAULT 2,    -- convites por cliente
    sugerir_horarios_configuracao    BOOLEAN      NOT NULL DEFAULT TRUE, -- só horários livres da agenda
    pedir_avaliacao_configuracao     BOOLEAN      NOT NULL DEFAULT FALSE,
    link_avaliacao_configuracao      VARCHAR(300),                       -- link do Google para avaliar
    inicio_envio_configuracao        TIME         NOT NULL DEFAULT '08:00', -- não manda mensagem de madrugada
    fim_envio_configuracao           TIME         NOT NULL DEFAULT '20:00',
    atualizado_em_configuracao       TIMESTAMPTZ  NOT NULL DEFAULT now()
);


-- =====================================================================
-- ÍNDICES (deixam rápidas as buscas mais comuns)
-- =====================================================================

CREATE INDEX idx_assinatura_empresa        ON assinatura (id_empresa);
CREATE INDEX idx_unidade_empresa           ON unidade (id_empresa);
CREATE INDEX idx_usuario_empresa           ON usuario (id_empresa);
CREATE INDEX idx_profissional_empresa      ON profissional (id_empresa);
CREATE INDEX idx_servico_empresa           ON servico (id_empresa);
CREATE INDEX idx_horario_profissional      ON horario (id_profissional, dia_semana_horario);
CREATE INDEX idx_bloqueio_profissional     ON bloqueio (id_profissional, inicio_bloqueio);

-- Lista de clientes e lista de recuperação ("quem sumiu")
CREATE INDEX idx_cliente_empresa_nome      ON cliente (id_empresa, nome_cliente);
CREATE INDEX idx_cliente_empresa_status    ON cliente (id_empresa, status_cliente);

-- Agenda do dia e histórico da cliente
CREATE INDEX idx_agendamento_agenda        ON agendamento (id_profissional, inicio_agendamento);
CREATE INDEX idx_agendamento_empresa_dia   ON agendamento (id_empresa, inicio_agendamento);
CREATE INDEX idx_agendamento_cliente       ON agendamento (id_cliente, inicio_agendamento);
CREATE INDEX idx_agendamento_envio         ON agendamento (id_envio);

-- Fila de mensagens e histórico por cliente
CREATE INDEX idx_envio_fila                ON envio (status_envio, programado_para_envio);
CREATE INDEX idx_envio_cliente             ON envio (id_cliente, criado_em_envio);
CREATE INDEX idx_envio_agendamento         ON envio (id_agendamento);


-- =====================================================================
-- DADOS INICIAIS: os planos da landing
-- =====================================================================

INSERT INTO plano (nome_plano, descricao_plano, preco_mensal_plano,
                   limite_profissionais_plano, limite_unidades_plano, limite_recuperacoes_plano) VALUES
    ('Solo', 'Para quem atende sozinho e quer parar de perder horário.',     49.00, 1,    1,    50),
    ('Pro',  'Para negócios com equipe que querem crescer com recorrência.', 114.99, 5,   1,    NULL),
    ('Rede', 'Para redes e franquias com várias unidades.',                  NULL,  NULL, NULL, NULL);


-- =====================================================================
-- EXEMPLO: "Receita recuperada" do mês (card 04 da landing)
-- Soma os atendimentos concluídos que vieram de um convite da Backly.
-- =====================================================================
--
-- SELECT SUM(valor_agendamento) AS receita_recuperada
-- FROM agendamento
-- WHERE id_empresa = :id_empresa
--   AND status_agendamento = 'concluido'
--   AND id_envio IS NOT NULL
--   AND inicio_agendamento >= date_trunc('month', now());
