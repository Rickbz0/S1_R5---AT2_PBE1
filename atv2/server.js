const express = require("express");
const app = express();
const PORT = 8081;

let media = 0;

app.use(express.json());

app.post("/alunos", (req, res) => {
    try {
        const { nome, notas } = req.body;

        if (!nome || !notas) {
            return res.status(400).json({mensagem: "Este dado tem que preencher obrigatoriamente"});
        }
        for (let i = 0; i < notas.length; i++) {
            
            if (notas[i] < 0 || notas[i] > 10 || isNaN(notas[i])) {
                return res.status(400).json({mensagem: "Essas notas não são validas"});
            }
            
        }

        const soma = notas.reduce((valorAcumulado, notaAtual) => {
            return valorAcumulado + notaAtual});

        media = soma / notas.length;

        if (media > 6) {
            res.status(201).json( {nome, media, mensagem: "Aprovado!"});
        }

        res.status(201).json( {nome, media, mensagem: "Reprovado!"});

    } catch (error) {
        console.error("Erro:", error);
        res.status(500).json({ errorMessage: error });
    }
})

// essa linha sempre deve ser a ultima 
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});