<!-- quoteDocumentList.html -->
<template>
  <div class="doc-container">
    <h2 class="doc-title">Mes Documents</h2>

    <template if:true={isLoading}>
      <div class="doc-loading">
        <p>Chargement des documents...</p>
      </div>
    </template>

    <template if:true={hasDocuments}>
      <template for:each={docList} for:item="doc">
        <div key={doc.title} class="doc-row">
          <div class="doc-info">
            <span class="doc-icon">📄</span>
            <div>
              <p class="doc-name">{doc.title}</p>
              <p class="doc-date">{doc.createdDate}</p>
              <p class="doc-quote">{doc.quoteName}</p>
            </div>
          </div>
          <div class="doc-actions">
            <a href={doc.downloadUrl}
               class="btn-download"
               target="_blank">
              ⬇ Télécharger
            </a>
            <button class="btn-print"
                    data-url={doc.downloadUrl}
                    onclick={handlePrint}>
              🖨 Imprimer
            </button>
          </div>
        </div>
      </template>
    </template>

    <template if:true={isEmpty}>
      <div class="doc-empty">
        <p>Aucun document contractuel disponible.</p>
      </div>
    </template>

    <template if:true={hasError}>
      <div class="doc-error">
        <p>Erreur lors du chargement des documents.</p>
      </div>
    </template>
  </div>
</template>