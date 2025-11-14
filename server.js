const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000; 8080;

// Configurações
app.use(cors());
app.use(express.static(path.join(__dirname, '.')));
app.use(express.json());

// Middleware para tratamento de erros
app.use((err, req, res, next) => {
    console.error('Erro no servidor:', err);
    res.status(500).json({ error: 'Erro interno do servidor' });
});

// Configurações da API UAZAPI
const BASE_URL = 'https://aproveitx.uazapi.com';

// Lista de instâncias UAZAPI com suas credenciais reais
const INSTANCES = [
    {
        "idnumber": "1",
        "id": "r9fe524d35b9e4b",
        "token": "70bc090c-9038-4c17-a0f1-5a59db0623be",
        "apiKey": "70bc090c-9038-4c17-a0f1-5a59db0623be"
    },
    {
        "idnumber": "2",
        "id": "r9f1f6a7b8c2a4a",
        "token": "e991c969-4799-499f-9944-66804544706f",
        "apiKey": "e991c969-4799-499f-9944-66804544706f"
    },
    {
        "idnumber": "3",
        "id": "r9f8b2c3d4e5f6a",
        "token": "f8d7e6c5-4b3a-4f2e-9a1b-2c3d4e5f6a7b",
        "apiKey": "f8d7e6c5-4b3a-4f2e-9a1b-2c3d4e5f6a7b"
    },
    {
        "idnumber": "4",
        "id": "r9f4a3b2c1d8e9f",
        "token": "3c2b1a09-8f7e-4d6c-b5a4-9e8d7c6b5a43",
        "apiKey": "3c2b1a09-8f7e-4d6c-b5a4-9e8d7c6b5a43"
    },
    {
        "idnumber": "5",
        "id": "r9fabcdef012345",
        "token": "98765432-1fed-4cba-9876-543210abcdef",
        "apiKey": "98765432-1fed-4cba-9876-543210abcdef"
    },
    {
        "idnumber": "6",
        "id": "r9f2b3c4d5e6f7a",
        "token": "6a5b4c3d-2e1f-4a8b-9c0d-8e7f6a5b4c3d",
        "apiKey": "6a5b4c3d-2e1f-4a8b-9c0d-8e7f6a5b4c3d"
    },
    {
        "idnumber": "7",
        "id": "r9f9a8b7c6d5e4f",
        "token": "5e4d3c2b-1a09-4f8e-b7c6-d5e4f3a2b109",
        "apiKey": "5e4d3c2b-1a09-4f8e-b7c6-d5e4f3a2b109"
    },
    {
        "idnumber": "8",
        "id": "r9f6a7b8c9d0e1f",
        "token": "2d1c0b9a-8f7e-4d6c-b5a4-9e8d7c6b5a43",
        "apiKey": "2d1c0b9a-8f7e-4d6c-b5a4-9e8d7c6b5a43"
    },
    {
        "idnumber": "9",
        "id": "r9f3b2c1d0e9f8a",
        "token": "8f7e6d5c-4b3a-4f2e-9a1b-2c3d4e5f6a7b",
        "apiKey": "8f7e6d5c-4b3a-4f2e-9a1b-2c3d4e5f6a7b"
    },
    {
        "idnumber": "10",
        "id": "r9f0a9b8c7d6e5f",
        "token": "7c6b5a43-2e1f-4a8b-9c0d-8e7f6a5b4c3d",
        "apiKey": "7c6b5a43-2e1f-4a8b-9c0d-8e7f6a5b4c3d"
    }
];

// Rota: Status simples de uma instância ou primeira disponível
app.get('/api/status', async (req, res) => {
    try {
        const instanceId = req.query.id;
        const instance = instanceId
            ? INSTANCES.find(i => i.id === instanceId)
            : INSTANCES[0];

        if (!instance) {
            return res.status(404).json({ error: 'Instância não encontrada' });
        }

        const response = await fetch(`${BASE_URL}/instance/status/${instance.id}`, {
            headers: { 'apikey': instance.apiKey }
        });

        const data = await response.json();
        res.json({
            status: data.connected ? 'connected' : 'disconnected',
            instanceId: instance.id
        });
    } catch (error) {
        console.error('Erro ao buscar status:', error);
        res.status(500).json({ error: 'Erro ao buscar status' });
    }
});

// Rota: Gera QR Code da primeira instância disponível
app.get('/api/qrcode', async (req, res) => {
    try {
        const instance = INSTANCES[0]; // Usa primeira instância

        const response = await fetch(`${BASE_URL}/instance/qrcode/image/${instance.id}`, {
            headers: { 'apikey': instance.apiKey }
        });

        if (!response.ok) {
            return res.status(response.status).json({
                error: 'Erro ao gerar QR Code',
                details: `API retornou status ${response.status}`
            });
        }

        const data = await response.json();

        if (data.qrcode) {
            res.json({
                qrcode: data.qrcode,
                instanceId: instance.id
            });
        } else {
            res.status(500).json({
                error: 'QR Code não disponível',
                details: 'API não retornou QR Code'
            });
        }
    } catch (error) {
        console.error('Erro ao gerar QR Code:', error);
        res.status(500).json({
            error: 'Erro ao gerar QR Code',
            details: error.message
        });
    }
});

// Rota: Status de todas instâncias (formato completo ou simples)
app.get('/api/instances-status', async (req, res) => {
    try {
        const format = req.query.format || 'simple';

        const statusPromises = INSTANCES.map(async (instance) => {
            try {
                const response = await fetch(`${BASE_URL}/instance/status/${instance.id}`, {
                    headers: { 'apikey': instance.apiKey }
                });

                const data = await response.json();

                if (format === 'full') {
                    return {
                        id: instance.id,
                        idnumber: instance.idnumber,
                        status: data.connected ? 'connected' : 'disconnected',
                        profileName: data.instance?.profileName || 'N/A',
                        owner: data.instance?.owner || 'N/A',
                        isBusiness: data.instance?.isBusiness || false,
                        plataform: data.instance?.platform || 'N/A'
                    };
                } else {
                    return {
                        id: instance.id,
                        status: data.connected ? 'connected' : 'disconnected'
                    };
                }
            } catch (error) {
                console.error(`Erro instância ${instance.id}:`, error);
                return {
                    id: instance.id,
                    status: 'error'
                };
            }
        });

        const instances = await Promise.all(statusPromises);
        res.json({ instances });
    } catch (error) {
        console.error('Erro ao buscar status das instâncias:', error);
        res.status(500).json({ error: 'Erro ao buscar status' });
    }
});

// Rota: Envia mensagem de texto
app.post('/api/send-text', async (req, res) => {
    try {
        const { phone, message, instanceId } = req.body;

        if (!phone || !message) {
            return res.status(400).json({ error: 'Telefone e mensagem são obrigatórios' });
        }

        const instance = instanceId
            ? INSTANCES.find(i => i.id === instanceId)
            : INSTANCES[0];

        if (!instance) {
            return res.status(404).json({ error: 'Instância não encontrada' });
        }

        const response = await fetch(`${BASE_URL}/message/sendText/${instance.id}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'apikey': instance.apiKey
            },
            body: JSON.stringify({ phone, message })
        });

        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Erro ao enviar mensagem:', error);
        res.status(500).json({ error: 'Erro ao enviar mensagem' });
    }
});

// Rota de saúde
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(port, () => {
    console.log(`🚀 BackEnd ImperiumSender rodando na porta ${port}`);
    console.log(`📡 API Disponível em http://localhost:${port}`);
    console.log(`🔗 Imperium Sender integrado com ${INSTANCES.length} instâncias`);
});
