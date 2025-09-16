const express = require('express');
const app = express();
const PORT = 8081; 

app.use(express.json());

app.post('/soma', (req, res) => {
    try {
        const numeros = req.body.numeros;

        if (!numeros || !numeros.length) {
            return res.status(400).json({ erro: "Envie os numeros" });
        }

        let soma = 0;

        for (let i = 0; i < numeros.length; i++) {
            const valor = numeros[i];

            if (valor != valor) { 
                return res.status(400).json({ erro: "Use somente numeros" });
            }

            soma += valor;
        }

        res.status(200).json({ numeros, soma });

    } catch (error) {
        console.error("Erro:", error);
        res.status(500).json({ erro: "Ocorreu um erro no servidor." });
    }
});

// linha sempre deve ser por ultima
app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost: ${PORT}`);
});
