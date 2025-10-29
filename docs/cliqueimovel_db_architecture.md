
# 🏗️ Arquitetura do Banco de Dados — Clique Imóvel Platform

## 📘 Visão Geral

O banco de dados da **Clique Imóvel Platform** foi projetado para suportar uma **plataforma imobiliária multi-tenant**, escalável e segura, com isolamento lógico por empresa (`company_id`) e políticas de acesso baseadas em **Row Level Security (RLS)**.

A estrutura prioriza:
- Multi-tenancy por `company_id`.
- Controle granular de permissões por usuário e função.
- Indexação avançada para consultas imobiliárias.
- Funções e triggers para automação e integridade.
- Auditoria e rastreabilidade via `activity_logs`.

---

## 🧱 Estrutura Principal

### 1. Empresas (`companies`)
Contém informações das empresas clientes (imobiliárias, parceiros, franquias).  
**Campos-chave:** `id`, `name`, `slug`, `domain`, `latitude`, `longitude`, `location`, `created_at`, `updated_at`.

**Relacionamentos:**
- 1:N com `users`
- 1:N com `properties`
- 1:N com `leads`, `contacts`, `contracts` e `communications`

**Índices:**
- `idx_companies_slug`
- `idx_companies_domain`
- `idx_companies_active` (filtrado)

---

### 2. Usuários (`users`)
Armazena os perfis dos utilizadores autenticados via Supabase Auth.  
**Campos:** `id`, `company_id`, `email`, `role`, `is_active`, `created_at`, `updated_at`.

**Relacionamentos:**
- FK `company_id → companies.id`
- 1:N com `properties`, `leads`, `activity_logs`

**Índices:**
- `idx_users_company_id`
- `idx_users_email`
- `idx_users_company_role`

---

### 3. Localizações Portuguesas (`pt_locations`)
Base de referência para **distritos, concelhos e freguesias**.  
Usada para georreferência de imóveis.

**Campos:** `id`, `distrito`, `concelho`, `freguesia`, `postal_code_prefix`, `latitude`, `longitude`, `location`.

**Índices:**
- `idx_pt_locations_distrito`
- `idx_pt_locations_location (GIST)`

---

### 4. Categorias de Propriedades (`property_categories`)
Categorias personalizáveis por empresa.

**Campos:** `id`, `company_id`, `name`, `slug`, `is_active`, `created_at`.

**Relacionamentos:**
- FK `company_id → companies.id`
- 1:N com `properties`

---

### 5. Propriedades (`properties`)
Tabela central do sistema, contendo imóveis publicados, vendidos ou arrendados.

**Campos principais:**
- Identificação: `id`, `company_id`, `slug`, `reference_code`
- Localização: `address_distrito`, `address_concelho`, `latitude`, `longitude`, `location`
- Dados comerciais: `listing_type`, `price`, `rent_price`, `price_per_sqm`, `rent_price_per_sqm`
- Status e publicação: `status`, `is_published`, `created_at`, `updated_at`

**Índices:**
- GIST (`location`)
- GIN (`search_vector`)
- Trigram (`full_address`)
- Vários índices parciais (`is_published`, `is_featured`, `price`, etc.)

**Triggers e Funções:**
- `generate_property_slug()` — cria slugs únicos.
- `update_property_location()` — gera `location` a partir de lat/long.
- `update_property_search_vector()` — cria campo de busca full-text.
- `calculate_price_per_sqm()` — calcula valores por m² automaticamente.

---

### 6. Unidades de Propriedade (`property_units`)
Representa frações/unidades dentro de empreendimentos.

**Campos:** `id`, `property_id`, `company_id`, `floor`, `status`, `price`, `area`.

**Relacionamentos:**
- FK `property_id → properties.id`
- FK `company_id → companies.id`

---

### 7. Imagens (`property_images`)
Armazena as imagens dos imóveis e unidades.

**Campos:** `id`, `property_id`, `unit_id`, `url`, `is_cover`, `position`.

**Relacionamentos:**
- FK `property_id → properties.id`
- FK `unit_id → property_units.id`

---

### 8. Leads (`leads`)
Registra potenciais clientes captados via website ou CRM.

**Campos:** `id`, `company_id`, `name`, `email`, `phone`, `status`, `lead_score`, `next_followup_date`, `assigned_to`.

**Relacionamentos:**
- FK `company_id → companies.id`
- FK `assigned_to → users.id`

---

### 9. Contatos (`contacts`)
Contém clientes ativos e leads convertidos.

**Campos:** `id`, `company_id`, `name`, `email`, `phone`, `nif`, `status`, `vip_status`, `assigned_to`, `last_contact_date`.

**Relacionamentos:**
- FK `company_id → companies.id`
- FK `assigned_to → users.id`

---

### 10. Visitas (`visits`)
Gestão de visitas agendadas a propriedades.

**Campos:** `id`, `company_id`, `property_id`, `contact_id`, `agent_id`, `scheduled_date`, `status`.

**Relacionamentos:**
- FK `property_id → properties.id`
- FK `contact_id → contacts.id`
- FK `agent_id → users.id`

---

### 11. Propostas (`proposals`)
Registra ofertas de compra ou arrendamento.

**Campos:** `id`, `company_id`, `property_id`, `contact_id`, `status`, `created_at`.

**Relacionamentos:**
- FK `property_id → properties.id`
- FK `contact_id → contacts.id`

---

### 12. Contratos (`contracts`)
Gestão de contratos de venda ou arrendamento.

**Campos:** `id`, `company_id`, `property_id`, `buyer_contact_id`, `seller_contact_id`, `status`, `signature_date`, `contract_number`.

**Relacionamentos:**
- FK `buyer_contact_id → contacts.id`
- FK `seller_contact_id → contacts.id`

---

### 13. Depoimentos (`testimonials`)
Avaliações e comentários de clientes.

**Campos:** `id`, `company_id`, `property_id`, `agent_id`, `rating`, `status`, `is_featured`.

---

### 14. Favoritos (`favorites`)
Permite salvar imóveis por usuários logados ou sessões anônimas.

**Campos:** `id`, `company_id`, `user_id`, `session_id`, `property_id`, `created_at`.

**Política RLS:**  
Permite leitura e exclusão apenas se `user_id = auth.uid()` ou `session_id = jwt_sess_id()`.

---

### 15. Logs de Atividade (`activity_logs`)
Auditoria de alterações e ações realizadas pelos usuários.

**Campos:** `id`, `company_id`, `entity_type`, `entity_id`, `user_id`, `action`, `created_at`.

**Políticas:**  
- Apenas `service_role` pode inserir (logs automáticos via API).
- Usuários visualizam apenas os logs da própria empresa.

---

### 16. Modelos de E-mail (`email_templates`)
Templates customizáveis por empresa.

**Campos:** `id`, `company_id`, `slug`, `subject`, `body_html`, `is_active`.

---

### 17. Comunicações (`communications`)
Histórico de interações (email, telefone, WhatsApp).

**Campos:** `id`, `company_id`, `lead_id`, `contact_id`, `communication_type`, `direction`, `created_at`.

---

## 🔐 Segurança e RLS

- **RLS habilitado** em todas as tabelas sensíveis.  
- Funções auxiliares:
  - `get_user_company_id()` — obtém o `company_id` do usuário logado.
  - `is_admin()` — verifica se o usuário é administrador.
  - `jwt_sess_id()` — lê o ID de sessão anônima.

- Políticas específicas permitem:
  - Leitura pública de imóveis publicados e localizações.
  - Escrita anônima em leads e favoritos.
  - Gestão interna apenas para usuários autenticados da empresa.

---

## ⚙️ Funções e Triggers Automáticas

| Função | Tabela | Descrição |
|--------|---------|-----------|
| `update_updated_at_column()` | Todas | Atualiza `updated_at` em cada `UPDATE`. |
| `generate_property_slug()` | properties | Cria slug único baseado no título. |
| `update_property_location()` | properties | Atualiza campo `location` (PostGIS). |
| `update_property_search_vector()` | properties | Atualiza índice full-text. |
| `calculate_price_per_sqm()` | properties | Calcula preço por m². |
| `update_company_location()` | companies | Define `location` geográfica. |
| `update_pt_location()` | pt_locations | Define `location` geográfica. |

---

## 📊 Índices e Otimização

- Índices compostos multi-tenant (sempre iniciam com `company_id`).
- Índices GIST e GIN para **buscas geográficas e full-text**.
- Índices parciais para filtros comuns (`is_published`, `is_active`, etc.).
- Índices temporais (`created_at DESC`) para ordenações rápidas.

---

## 🧩 Extensões Requeridas

```sql
CREATE EXTENSION IF NOT EXISTS unaccent;
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS postgis;
```

Essas extensões suportam busca fonética, trigram e geolocalização.

---

## 🧠 Boas Práticas e Governança

- **RLS obrigatório:** evita vazamento de dados entre empresas.  
- **FKs consistentes:** garantem integridade relacional.  
- **Auditoria completa:** via `activity_logs`.  
- **Backups automáticos:** recomendação de rotina diária.  
- **Versionamento:** manter este schema versionado em migrations SQL controladas.

---

## 🧾 Sumário Relacional Simplificado

```text
companies
 ├── users
 ├── property_categories
 ├── properties
 │    ├── property_units
 │    ├── property_images
 │    ├── leads
 │    ├── contacts
 │    ├── proposals
 │    ├── contracts
 │    └── testimonials
 ├── email_templates
 ├── communications
 └── activity_logs
```

---

## 📄 Última Atualização
Gerado automaticamente por GPT-5 — 22 de outubro de 2025.
