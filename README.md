# ImperiumSender Backend

Backend Node.js/Express para sistema de envio em massa WhatsApp com integração UAZAPI.

## Instalação

```bash
cd backend
npm install
```

## Execução

```bash
# Desenvolvimento (com auto-reload)
npm run dev

# Produção
npm start
```

O servidor roda na porta **3000** por padrão.

## Endpoints

### Status

- `GET /api/status?id={instanceId}` - Status de instância específica ou primeira
- `GET /api/instances-status?format=full` - Status de todas instâncias

### QR Code

- `GET /api/qrcode` - Gera QR Code para primeira instância

### Mensagens

- `POST /api/send-text` - Envia mensagem de texto

  ```json
  {
    "phone": "5511999999999",
    "message": "Sua mensagem",
    "instanceId": "opcional"
  }
  ```

### Health Check

- `GET /health` - Verifica se API está online

## Configuração

As instâncias estão hardcoded em `server.js`. Para adicionar/remover instâncias, edite o array `INSTANCES`.

## CORS

CORS está habilitado para todas as origens. Em produção, ajuste para permitir apenas seu domínio.
