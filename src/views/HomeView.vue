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

        <button class="createBarBtn" @click="$router.push('/creer-ma-barre')">
          Composer ma barre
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
  <section class="howItWorks">
    <div class="hiw_text">
      <span>SIMPLE COMME BONJOUR</span>
      <h2>3 étapes pour composer ta barre</h2>

      <div class="hiw_btns">
        <button class="createBarBtn" @click="$router.push('/creer-ma-barre')">
          Composer
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M14 7l5 5-5 5"></path></svg>
        </button>

        <button class="viewRecipesBtn" @click="$router.push('/recettes')">
          Recettes
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M14 7l5 5-5 5"></path></svg>
        </button>

        <em>ou consulte nos recettes déjà créées et modifiables ;)</em>
      </div>
    </div>
      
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
  </section>

  <!-- Our why ? -->
  <section class="why_section">
    <span>POURQUOI LE FAIT MAISON ?</span>
    <div class="OW_text">
      <h2>
        Plus de contrôle.
        <br>
        Moins de compromis.
      </h2>

      <p>Les barres industrielles sont souvent coûteuses et ultra-transformées. En’CAA t’aide à faire mieux, simplement.</p>
    </div>
    
    <div class="OW_articles">
      <article>
        <span class="icon-box1">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h14a2 2 0 0 1 2 2v10H4a2 2 0 0 1-2-2V6Z"></path><path d="M4 6V4h12v2M15 11h5v4h-5a2 2 0 0 1 0-4Z"></path></svg>
        </span>
        <h3>Économique</h3>
        <p>Jusqu’à 70% moins cher qu’une barre industrielle, sans sacrifier la qualité.</p>
      </article>

      <article>
        <span class="icon-box2">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z"></path><path d="m19 17 .7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7L19 17Z"></path></svg>
        </span>
        <h3>100% personnalisable</h3>
        <p>Goûts, allergies, objectifs : ajuste chaque ingrédient selon tes besoins.</p>
      </article>

      <article>
        <span class="icon-box3">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"></path></svg>
        </span>
        <h3>Prête pour la semaine</h3>
        <p>Une seule préparation, plusieurs collations pour le sport, les cours ou le travail.</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
/* Section 1 : Introduction */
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
  width: 50%;
}

.home_img {
  height: 31.25rem;
  width: 37.5rem;
  background-color: var(--pink);
  border-radius: 50%;
}

.createBarBtn {
  border: 0;
  border-radius: 0.875rem;
  background: var(--brown);
  color: white;
  min-height: 2.875rem;
  padding: 0 1.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .5rem;
  font-weight: 700;
  font-size: 0.875rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.createBarBtn:hover {
  cursor: pointer;
  transform: translateY(-3px);
}

.viewRecipesBtn {
  border: 0;
  background: var(--canvas);
  border-radius: 0.875rem;
  color: var(--text);
  padding: 0 1.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .5rem;
  font-weight: 700;
  font-size: 0.875rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.viewRecipesBtn:hover {
  cursor: pointer;
  transform: translateY(-3px);
}

/* Section 2 : How it works */
.howItWorks {
  padding: 4rem 5rem;
  background-color: var(--pink);
  border-radius: 2rem;
  display: flex;
  gap: 3rem;
  margin: 4rem 0;
}

.hiw_text span {
  font-size: 0.875rem;
  color: var(--brown);
  font-weight: bold;
}

.hiw_btns {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
}

.hiw_btns em {
  color: var(--menu-text);
  font-size: 0.8rem;
  margin-top: 0.5rem;
}

.steps {
  display: flex;
  flex-direction: column;
  width: 50%;
}

.step {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--tan);
  color: var(--text);
}

.step:first-child {
  padding-top: 0;
}

.step:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

/* Cercle numéroté */
.step > span {
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  border: 1px solid var(--tan);
  display: grid;
  place-items: center;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--brown);
}

.step strong {
  display: block;
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 0.35rem;
}

.step p {
  margin: 0;
  font-size: 0.875rem;
  color: var(--brown);
}

/* Section 3 : Our why ? */
.why_section {
  margin: 4rem 0;
}

.why_section span {
  font-size: 0.875rem;
  color: var(--brown);
  font-weight: bold;
}

.OW_text {
  margin-bottom: 4rem;
  align-items: end;
}

.OW_text p {
  width: 50%;
  color: var(--text);
}

.OW_articles {
  display: flex;
  gap: 2rem;
}

.OW_articles article {
  padding: 2rem;
  border-radius: 1rem;
  display: flex;
  flex-direction: column;
  color: var(--text);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.OW_articles article:hover {
  transform: translateY(-3px);
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.1);
}

.OW_articles article p {
  color: var(--menu-text);
  font-size: 0.875rem;
}

.OW_articles article:nth-child(1) {
  background-color: var(--white);
}

.OW_articles article:nth-child(2) {
  background-color: var(--blush);
}

.OW_articles article:nth-child(3) {
  background-color: var(--lime);
}

.OW_articles article svg {
  color: var(--brown);
}

.OW_articles article span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border-radius: 25%;
  margin-bottom: 1rem;
}

.icon-box1 {
  background-color: var(--blush);
}

.icon-box2 {
  background-color: var(--lime);
}

.icon-box3 {
  background-color: var(--pink);
}
</style>
