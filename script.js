const name = "Zara Darkbane";
const characterClass = "Hechicera";
const level = 7;
let health = 80;
let mana = 120;
const attack = 45;
const defense = 30;

function calculateDamage(attackValue, defenseValue) {
  const damage = attackValue - defenseValue;
  return damage < 0 ? 0 : damage;
}

const isAlive = (currentHealth) => currentHealth > 0;

const canCastSpell = (currentMana, spellCost, isStunned) => {
  return currentMana >= spellCost && isStunned === false;
};

function getPresentation(characterName, characterClassName, characterLevel) {
  return `${characterName} — ${characterClassName} (Nivel ${characterLevel})`;
}

const challengeForm = document.getElementById("challenge-form");

challengeForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const challengerNameInput = document.getElementById("challenger-name").value;
  const challengerClassInput = document.getElementById("challenger-class").value;
  const challengerLevelInput = Number(
    document.getElementById("challenger-level").value
  );

  const damageResult = calculateDamage(attack, defense);
  console.log("Damage:", damageResult);

  const aliveStatus = isAlive(health);
  console.log("Is alive:", aliveStatus);

  const spellCost = 30;
  const isStunned = false;
  const canCast = canCastSpell(mana, spellCost, isStunned);
  console.log("Can cast spell:", canCast);

  const presentation = getPresentation(
    challengerNameInput,
    challengerClassInput,
    challengerLevelInput
  );
  console.log("Presentation:", presentation);
});