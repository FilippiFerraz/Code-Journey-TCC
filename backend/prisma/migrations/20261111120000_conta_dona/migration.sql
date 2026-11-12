-- Conta dona do sistema: coluna nova (padrão false para todas) e a conta do
-- criador do projeto marcada como dona. Só acrescenta — não apaga dados.
ALTER TABLE "usuarios" ADD COLUMN "dono" BOOLEAN NOT NULL DEFAULT false;

-- A dona é sempre administradora.
UPDATE "usuarios" SET "dono" = true, "role" = 'administrador'
WHERE lower("email") = 'filippimatheus@gmail.com';
