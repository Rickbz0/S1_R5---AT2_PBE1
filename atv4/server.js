const express = require('express');
const app = express();
const PORT = 8081; 

app.use(express.json());

app.post('/soma', (req, res) => {
    try {
        const numeros = req.body;

        if (numeros == "") {
            return res.status(400).json({ erro: "Envie só numeros válidos" });
        }

       const numValidos = numeros.filter(
        (num) => typeof num === "number" && isNaN(numeros)
       );

       const soma =  numValidos.reduce((totalAcumulado, nota) => {
        return totalAcumulado + nota
       });

       res.status(201).json({ soma });

    } catch (error) {
        console.error("Erro:", error);
        res.status(500).json({ erro: "Ocorreu um erro no servidor." });
    }
});

// linha sempre deve ser por ultima
app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost: ${PORT}`);
});
