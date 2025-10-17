# 🎂 Filtro de Aniversariantes

Este projeto é uma aplicação web simples que permite **filtrar aniversariantes** de um arquivo CSV ou Excel (`.xlsx`, `.xls`) com base em **mês e intervalo de dias**.  
Foi desenvolvido com **JavaScript puro (vanilla JS)**, utilizando as bibliotecas [PapaParse](https://www.papaparse.com/) e [SheetJS (XLSX)](https://sheetjs.com/).

---

## 🚀 Funcionalidades

- 📤 **Upload de arquivos** nos formatos `.csv`, `.xlsx` ou `.xls`  
- 🔍 **Seleção automática** das colunas de nome e data  
- 📅 **Filtro por mês e intervalo de dias** (ex: aniversariantes de 10 a 20 de março)  
- 📊 **Exibição dos resultados em tabela**, com nome e data formatada (dd/mm/aaaa)  
- 🧹 **Botão de limpeza** para redefinir o filtro  

---

## 🧩 Tecnologias Utilizadas

- **HTML5**  
- **CSS3**  
- **JavaScript (ES6+)**  
- [PapaParse](https://www.papaparse.com/) — leitura de arquivos CSV  
- [SheetJS (XLSX)](https://sheetjs.com/) — leitura de arquivos Excel  

---

## ⚙️ Como Usar

1. Faça o upload de um arquivo `.csv` ou `.xlsx` que contenha:
   - uma coluna de **nomes**
   - uma coluna de **datas de nascimento**

2. O sistema tentará identificar automaticamente as colunas corretas.  
   Caso não acerte, selecione manualmente nos campos exibidos.

3. Escolha o **mês** e o **intervalo de dias** que deseja filtrar.  
   Exemplo: mês “3” (março), do dia “10” até “20”.

4. Clique em **“Filtrar”**.  
   Os aniversariantes serão exibidos em uma tabela.

5. Clique em **“Limpar”** para remover os resultados e aplicar um novo filtro.

---

## 📦 Instalação (opcional)

Se quiser rodar o projeto localmente:

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/projeto-aniversariantes.git

# Acesse a pasta
cd projeto-aniversariantes

# Abra o arquivo index.html no navegador