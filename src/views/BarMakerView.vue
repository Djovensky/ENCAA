<template>
  <div>
    <span>Atelier de création</span>
    <h1>Compose ta barre</h1>
    <p>Ajuste les ingrédients. Les valeurs se mettent à jour instantanément.</p>

    <button>Mes recettes</button>
    <button>Exporter / Importer</button>
  </div>

  <div class="bar_maker">
    <div>
      <section>
        <h3>Allergies et intolérances</h3>
        <p>Sélectionne ce que tu souhaites éviter.</p>

        <button>Arachides</button>
        <button>Fruits à coque</button>
        <button>Lactose</button>
        <button>Gluten</button>
        <button>Soja</button>
      </section>
    
      <section>
        <!-- Ingredients list -->
        <article></article>
        <button>Ajouter un ingrédient</button>
      </section>
    </div>
    
    <aside>

    </aside>
  </div>
</template>
