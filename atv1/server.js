const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/usuarios/novo', (req, res) => {
    try {
       
        const { nome, email, senha } = req.body;

        if (!nome || nome.length < 3) {
            return res.status(400).json({ error: "Nome deve ter no minimo 3 caracteres" });
        }

        if (!email || email.includes('@')) {
            return res.status(400).json({ error: "Email invalido" });
        }

        if (!senha || senha.length < 4) {
            return res.status(400).json({ error: "Senha deve ter no minimo 4 caracteres" });
        }

        let usuarios = [];

        if (fs.existsSync('usuarios.json')) { 
            const dados = fs.readFileSync('usuarios.json');
            usuarios = JSON.parse(dados);
        }

        usuarios.push({ nome, email, senha });
       
        res.status(201).json({ messagem: "Usuario criado" });

        if (fs.existsSync(arquivoJson)) {
            usuarios = JSON.parse(fs.readFileSync(arquivoJson, "utf-8"));
            usuarios.push(novoUsuario);
            fs.writeFileSync(arquivoJson, JSON.stringify(usuarios, null, 2), "utf-8");
        } else {
            usuarios.push(novoUsuario);
            fs.writeFileSync(arquivoJson, JSON.stringify(usuarios, null, 2), "utf-8");
        }

    } catch (error) {
        
        console.error("Erro:", error);
        res.status(500).json({ errorMessage: "Erro no servidor" });
    }
});

// sempre ultima linha
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
