<template>
  <section class="about_section">
    <div>
      <span>À PROPOS DU PROJET</span>
      <h2>Bien manger ne devrait être ni compliqué, <em>ni hors de prix.</em></h2>
    </div>
    
    <p>
      En’CAA est né d’une question simple : <strong>peut-on créer une barre protéinée meilleure, moins chère et vraiment adaptée à chacun ?</strong>
      Notre réponse tient dans cet outil, des recettes testées et une série de vidéos pour rendre le fait maison simple et accessible.
    </p>
  </section>

  <section class="mission_section">
    <span>NOTRE MISSION</span>
    <h1>Vous aider à composer <em>votre</em> barre protéinée.</h1>
    <p>
      Nous voulons vous donner les clés pour créer la barre qui vous ressemble, avec des ingrédients simples et un budget maîtrisé.
      En’CAA est un projet open-source : nous espérons que vous l’utiliserez, le partagerez et le ferez évoluer à votre façon.
    </p>
  </section>

  <section class="team_section">
    <span>NOTRE ÉQUIPE</span>
    <h1>4 étudiants, 1 même objectif.</h1>
    <p>
      Nous sommes quatre étudiants réunis autour d’une passion commune pour la nutrition et le « fait maison ».
      Réalisé dans le cadre de notre travail interdisciplinaire de maturité professionnelle (TIP), ce projet croise nos compétences — de la cuisine au code, en passant par l’économie et la communication — pour prouver qu’on peut reprendre le contrôle sur ce qu’on mange.
    </p>
  </section>

  <section class="disclaimer_section">
    <h2>La nutrition, avec <em>sérieux et transparence.</em></h2>
    <p>
      Bien que ce projet ait bénéficié des conseils précieux de Pauline Miche, nutritionniste certifiée, cet outil n’est pas parfait.
      Les valeurs affichées restent indicatives : <strong>VERIFIEZ TOUJOURS</strong> ce que vous consommez, la composition exacte sur les emballages et les risques d’allergies ou de contamination croisée.
    </p>
    <div class="disclaimer_icon">
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2.5 20h19L12 3Z"></path><path d="M12 9v5M12 17h.01"></path></svg>
      <p>Les informations de l’application sont données à titre informatif et ne remplacent jamais l’avis d’un médecin ou d’un professionnel de santé.</p>
    </div>
  </section>
</template>


<style scoped>
/* Section 1 : about */
  section {
    margin: 4rem 0;
  }

  section span {
    font-size: 0.875rem;
    color: var(--brown);
    font-weight: bold;
  }

  .about_section {
    display: flex;
    align-items: end;
  }

  .about_section div {
    width: 50%;
  }

  .about_section p {
    width: 50%;
    font-size: 1.2rem;
    color: var(--text);
  }


  /* Section 2 : mission */

  /* Section 3 : team */

  /* Section 4 : disclaimer */
  .disclaimer_section {
    background-color: var(--pink);
    padding: 2rem;
    border-radius: 2rem;  
    color: var(--text);
  }

  .disclaimer_icon {
    display: flex;
    align-items: center;
    gap: .5rem;
  }
</style>