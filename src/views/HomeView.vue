<script setup lang="ts">

</script>

<template>
  <!-- Introduction -->
  <section>
    <div class="intro">
      <div class="intro_text">
        <span>UN PROJET TIP</span>
        <h1>
          Ta barre protéinée.
          <br>
          <em>Faite par toi.</em>
        </h1>
        <p>Des ingrédients simples, un budget maîtrisé et une recette qui s’adapte vraiment à ton quotidien.</p>
        <button class="createViewBtn" @click="$router.push('/creer-ma-barre')">
          Créer ma barre
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M14 7l5 5-5 5"></path></svg>
        </button>
        <button class="viewRecipesBtn" @click="$router.push('/recettes')">
          Consulter les recettes
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M14 7l5 5-5 5"></path></svg>
        </button>
      </div>

      <div class="home_img">
      
      </div>
    </div>
  </section>
  
  <!-- How it works -->
  <section>
    <span>Simple comme bonjour</span>
    <h1>3 étapes pour composer ta barre</h1>
      
    <div class="steps">
      <div class="step">
          <span>1</span>
          <div>
            <strong>Choisis tes ingrédients</strong>
            <p>Pars d’une base ou compose librement.</p>
          </div>
      </div>

      <div class="step">
        <span>2</span>
        <div>
          <strong>Ajuste les quantités</strong>
          <p>Les valeurs se calculent en direct.</p>
        </div>
      </div>
      <div class="step">
        <span>3</span>
        <div>
          <strong>Prépare &amp; savoure</strong>
          <p>Conserve tes barres jusqu’à 7 jours.</p>
        </div>
      </div>
    </div>

    <button>Composer ma barre</button>
    <button>Consulter les recettes</button>    
  </section>

  <!-- Our why ? -->
  <section>
    <span>Pourquoi le fait maison ?</span>
    <h1>
      Plus de contrôle.
      <br>
      Moins de compromis.
    </h1>

    <p>Les barres industrielles sont souvent coûteuses et ultra-transformées. En’CAA t’aide à faire mieux, simplement.</p>

    <article>
      <span>Icone porte monnaie</span>
      <h3>Economique</h3>
      <p>Jusqu’à 70% moins cher qu’une barre industrielle, sans sacrifier la qualité.</p>
    </article>

    <article>
      <span>Icone étoiles</span>
      <h3>100% personnalisable</h3>
      <p>Goûts, allergies, objectifs : ajuste chaque ingrédient selon tes besoins.</p>
    </article>

    <article>
      <span>Icone temps</span>
      <h3>Prête pour la semaine</h3>
      <p>Une seule préparation, plusieurs collations pour le sport, les cours ou le travail.</p>
    </article>
  </section>
</template>

<style scoped>
.intro {
  display: flex;
  align-items: center;
  gap: 6rem;
  margin: 4rem 0;
}

.intro p {
  font-size: 1.25rem;
  color: var(--text);
}

.intro_text span {
  font-size: 0.875rem;
  color: var(--brown);
  font-weight: bold;
}

.intro_text {
  max-width: 40rem;
}

.home_img {
  height: 500px;
  width: 600px;
  background-color: var(--pink);
  border-radius: 50%;
}

.createViewBtn {
  border: 0;
  border-radius: 12px;
  background: var(--brown);
  color: white;
  min-height: 46px;
  padding: 0 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  font-weight: 700;
  font-size: 14px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.createViewBtn:hover {
  cursor: pointer;
  transform: translateY(-3px);
}

.viewRecipesBtn {
  border: 0;
  background: var(--canvas);
  color: var(--text);
  min-height: 46px;
  padding: 0 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  font-weight: 700;
  font-size: 14px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.viewRecipesBtn:hover {
  opacity: 80%;
  cursor: pointer;
  transform: translateY(-3px);
}

</style>
