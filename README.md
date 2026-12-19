# n8n Webhook API

React, TypeScript ve Next.js App Router ile hazırlanmış, n8n HTTP Webhook node'larıyla kullanılabilen bir API. API endpoint'leri Next.js Route Handler'ları olarak çalışır.

## Gereksinimler

- Node.js 20.9 veya üzeri (Next.js 16 gereksinimi)
- npm
- n8n webhook adresi (`/api/webhook/trigger` için)

## Kurulum ve çalıştırma

```bash
cd backend
npm install
```

`.env.example` dosyasını `.env.local` olarak kopyalayın ve n8n Webhook node'unuzun URL'sini girin:

```env
N8N_WEBHOOK_URL=https://your-n8n-host/webhook/your-webhook-id
```

Geliştirme sunucusunu başlatın:

```bash
npm run dev
```

API `http://localhost:3000` adresinde çalışır. Üretim derlemesi için `npm run build`, derlemeyi başlatmak için `npm start` komutlarını kullanın. n8n tarafında bir **Webhook** node'u ekleyin, HTTP metodunu `POST` seçin ve node'un URL'sini `.env.local` dosyasındaki `N8N_WEBHOOK_URL` değerine yazın.

## Endpoint'ler

### `POST /api/webhook/receive`

Gelen JSON içinde boş olmayan `name`, `email` ve `message` alanları bulunmalıdır. Veri terminale yazdırılır. Gerekli alanlar eksik veya boşsa `400` döner.

Başarılı yanıt (`200`):

```json
{
  "success": true,
  "message": "Webhook verisi başarıyla alındı.",
  "data": {
    "name": "Ahmet Yılmaz",
    "email": "ahmet@example.com",
    "message": "Merhaba, bilgi almak istiyorum."
  }
}
```

### `GET /api/webhook/trigger`

Örnek sipariş payload'unu `N8N_WEBHOOK_URL` adresine POST eder. n8n yanıtı JSON ise nesne, değilse metin olarak `n8nResponse` alanında döner. Bağlantı veya n8n isteği başarısız olduğunda `502` döner.

Gönderilen payload:

```json
{
  "event": "new_order",
  "orderId": "ORD-1001",
  "customer": "Ahmet Yılmaz",
  "amount": 1500
}
```

## Postman ile test

Her iki istekte de Postman'de **Body → raw → JSON** seçin ve `Content-Type: application/json` başlığını kullanın.

**Veri almayı test et**

- Method: `POST`
- URL: `http://localhost:3000/api/webhook/receive`
- Body:

```json
{
  "name": "Ahmet Yılmaz",
  "email": "ahmet@example.com",
  "message": "Merhaba, bilgi almak istiyorum."
}
```

Eksik alan testi için örneğin `message` alanını kaldırın; yanıt `400` olur.

**n8n workflow'unu tetikle**

- Method: `GET`
- URL: `http://localhost:3000/api/webhook/trigger`
- Body gerekmez.

`N8N_WEBHOOK_URL` ayarlanmadıysa `500`, n8n bağlantısı veya isteği başarısızsa `502` yanıtı alınır. Endpoint'ler çapraz kaynak (CORS) isteklerini de kabul eder.
