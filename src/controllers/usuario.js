
const db = require('../db');

// Listar usuários
async function listar(req, res) {
    try {
        const [usuarios] = await db.query(
            'SELECT id, nome, email FROM usuario'
        );

        res.json(usuarios);
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao listar usuários.' });
    }
}

// Buscar usuário
async function buscar(req, res) {
    try {
        const [usuarios] = await db.query(
            'SELECT id, nome, email FROM usuario WHERE id = ?',
            [req.params.id]
        );

        if (usuarios.length === 0) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado.'
            });
        }

        res.json(usuarios[0]);
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao buscar usuário.' });
    }
}

// Cadastrar usuário
async function cadastrar(req, res) {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).json({
            mensagem: 'Informe nome, email e senha.'
        });
    }

    try {
        const [resultado] = await db.query(
            'INSERT INTO usuario (nome, email, senha) VALUES (?, ?, PASSWORD(?))',
            [nome, email, senha]
        );

        res.status(201).json({
            mensagem: 'Usuário cadastrado com sucesso.',
            id: resultado.insertId
        });

    } catch (erro) {
        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                mensagem: 'Email já cadastrado.'
            });
        }

        res.status(500).json({ mensagem: 'Erro ao cadastrar usuário.' });
    }
}

// Atualizar usuário
async function atualizar(req, res) {
    const { nome, email, senha } = req.body;

    if (!nome || !email) {
        return res.status(400).json({
            mensagem: 'Informe nome e email.'
        });
    }

    try {
        let resultado;

        if (senha) {
            [resultado] = await db.query(
                'UPDATE usuario SET nome = ?, email = ?, senha = PASSWORD(?) WHERE id = ?',
                [nome, email, senha, req.params.id]
            );
        } else {
            [resultado] = await db.query(
                'UPDATE usuario SET nome = ?, email = ? WHERE id = ?',
                [nome, email, req.params.id]
            );
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado.'
            });
        }

        res.json({ mensagem: 'Usuário atualizado com sucesso.' });

    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao atualizar usuário.' });
    }
}

// Excluir usuário
async function excluir(req, res) {
    try {
        const [resultado] = await db.query(
            'DELETE FROM usuario WHERE id = ?',
            [req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado.'
            });
        }

        res.json({ mensagem: 'Usuário excluído com sucesso.' });

    } catch (erro) {
        if (erro.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                mensagem: 'Usuário possui ocorrências cadastradas.'
            });
        }

        res.status(500).json({ mensagem: 'Erro ao excluir usuário.' });
    }
}

// Login
async function login(req, res) {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({
            mensagem: 'Informe email e senha.'
        });
    }

    try {
        const [usuarios] = await db.query(
            'SELECT id, nome, email FROM usuario WHERE email = ? AND senha = PASSWORD(?)',
            [email, senha]
        );

        if (usuarios.length === 0) {
            return res.status(401).json({
                mensagem: 'Email ou senha inválidos.'
            });
        }

        res.json({
            mensagem: 'Login realizado com sucesso.',
            usuario: usuarios[0]
        });

    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao realizar login.' });
    }
}

module.exports = {
    listar,
    buscar,
    cadastrar,
    atualizar,
    excluir,
    login
};
