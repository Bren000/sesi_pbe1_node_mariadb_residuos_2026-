
const db = require('../db');

// Listar ocorrências
async function listar(req, res) {
    try {
        const [ocorrencias] = await db.query(`
            SELECT o.id, o.usuarioId, u.nome AS usuario,
                   o.local, o.tipoResiduo, o.nivelRisco,
                   o.data, o.status
            FROM ocorrencia o
            INNER JOIN usuario u ON o.usuarioId = u.id
            ORDER BY o.id
        `);

        res.json(ocorrencias);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao listar ocorrências.'
        });
    }
}

// Buscar ocorrência
async function buscar(req, res) {
    try {
        const [ocorrencias] = await db.query(
            'SELECT * FROM ocorrencia WHERE id = ?',
            [req.params.id]
        );

        if (ocorrencias.length === 0) {
            return res.status(404).json({
                mensagem: 'Ocorrência não encontrada.'
            });
        }

        res.json(ocorrencias[0]);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao buscar ocorrência.'
        });
    }
}

// Cadastrar ocorrência
async function cadastrar(req, res) {
    const {
        usuarioId,
        local,
        tipoResiduo,
        nivelRisco,
        status
    } = req.body;

    if (!usuarioId || !local || !tipoResiduo) {
        return res.status(400).json({
            mensagem: 'Informe usuário, local e tipo de resíduo.'
        });
    }

    try {
        const [resultado] = await db.query(
            `INSERT INTO ocorrencia
            (usuarioId, \`local\`, tipoResiduo, nivelRisco, status)
            VALUES (?, ?, ?, COALESCE(?, 'Medio'), COALESCE(?, 'Novo'))`,
            [
                usuarioId,
                local,
                tipoResiduo,
                nivelRisco || null,
                status || null
            ]
        );

        res.status(201).json({
            mensagem: 'Ocorrência cadastrada com sucesso.',
            id: resultado.insertId
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar ocorrência.'
        });
    }
}

// Atualizar ocorrência
async function atualizar(req, res) {
    const {
        usuarioId,
        local,
        tipoResiduo,
        nivelRisco,
        status
    } = req.body;

    if (!usuarioId || !local || !tipoResiduo || !nivelRisco || !status) {
        return res.status(400).json({
            mensagem: 'Preencha todos os campos.'
        });
    }

    try {
        const [resultado] = await db.query(
            `UPDATE ocorrencia
            SET usuarioId = ?, \`local\` = ?, tipoResiduo = ?,
            nivelRisco = ?, status = ?
            WHERE id = ?`,
            [
                usuarioId,
                local,
                tipoResiduo,
                nivelRisco,
                status,
                req.params.id
            ]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Ocorrência não encontrada.'
            });
        }

        res.json({
            mensagem: 'Ocorrência atualizada com sucesso.'
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao atualizar ocorrência.'
        });
    }
}

// Excluir ocorrência
async function excluir(req, res) {
    try {
        const [resultado] = await db.query(
            'DELETE FROM ocorrencia WHERE id = ?',
            [req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Ocorrência não encontrada.'
            });
        }

        res.json({
            mensagem: 'Ocorrência excluída com sucesso.'
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao excluir ocorrência.'
        });
    }
}

// Resumo de resíduos tratados
async function resumoTratados(req, res) {
    try {
        const [resultado] = await db.query(
            "SELECT COUNT(*) AS totalTratados FROM ocorrencia WHERE status = 'Tratado'"
        );

        res.json(resultado[0]);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao gerar resumo.'
        });
    }
}

module.exports = {
    listar,
    buscar,
    cadastrar,
    atualizar,
    excluir,
    resumoTratados
};
