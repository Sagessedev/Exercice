// On attend que tout le HTML soit chargé pour exécuter le script
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Sélection des éléments du DOM ---
    const displayElement = document.getElementById('display');
    const numberButtons = document.querySelectorAll('[data-number]');
    const operatorButtons = document.querySelectorAll('[data-operator]');
    const equalsButton = document.querySelector('[data-equals]');
    const clearButton = document.querySelector('[data-clear]');
    const deleteButton = document.querySelector('[data-delete]');
    const decimalButton = document.querySelector('[data-decimal]');

    // --- 2. La classe Calculatrice ---
    class Calculator {
        constructor(displayElement) {
            this.displayElement = displayElement;
            this.clear(); // Initialise la calculatrice à zéro
        }

        // Méthode pour tout effacer (AC)
        clear() {
            this.currentOperand = '0';
            this.previousOperand = '';
            this.operation = undefined;
            this.updateDisplay();
        }

        // Méthode pour effacer le dernier chiffre (DEL)
        deleteNumber() {
            this.currentOperand = this.currentOperand.toString().slice(0, -1);
            // Si on efface tout, on remet '0'
            if (this.currentOperand === '') {
                this.currentOperand = '0';
            }
            this.updateDisplay();
        }

        // Méthode pour ajouter un chiffre (ou un point)
        appendNumber(number) {
            // Empêche d'ajouter plusieurs points
            if (number === '.' && this.currentOperand.includes('.')) return;
            
            // Si l'opérande actuel est '0', on le remplace, sinon on ajoute
            if (this.currentOperand === '0' && number !== '.') {
                this.currentOperand = number;
            } else {
                this.currentOperand = this.currentOperand.toString() + number.toString();
            }
            this.updateDisplay();
        }

        // Méthode pour choisir une opération (+, -, *, /)
        chooseOperation(operation) {
            // Si on ne tape pas de nombre, on ne fait rien
            if (this.currentOperand === '0') {
                 // Permet de changer d'opérateur si on s'est trompé
                if (this.previousOperand !== '') {
                    this.operation = operation;
                }
                return;
            }
            
            // Si on enchaîne les opérations (ex: 5 + 5 + 3), on calcule d'abord
            if (this.previousOperand !== '') {
                this.compute();
            }

            // On stocke l'opération et l'opérande
            this.operation = operation;
            this.previousOperand = this.currentOperand;
            this.currentOperand = '0'; // Prêt pour le prochain nombre
        }

        // Méthode pour effectuer le calcul (=)
        compute() {
            let computation;
            const prev = parseFloat(this.previousOperand);
            const current = parseFloat(this.currentOperand);

            // S'il manque un nombre, on ne fait rien
            if (isNaN(prev) || isNaN(current)) return;

            switch (this.operation) {
                case '+':
                    computation = prev + current;
                    break;
                case '-':
                    computation = prev - current;
                    break;
                case '*':
                    computation = prev * current;
                    break;
                case '/':
                    // Gestion de la division par zéro
                    if (current === 0) {
                        computation = 'Erreur';
                    } else {
                        computation = prev / current;
                    }
                    break;
                default:
                    return;
            }

            if (computation === 'Erreur') {
                this.currentOperand = 'Erreur';
            } else {
                // Arrondir pour éviter les problèmes de virgule flottante (ex: 0.1 + 0.2)
                this.currentOperand = Math.round(computation * 100000) / 100000;
            }
            
            this.operation = undefined;
            this.previousOperand = '';
            this.updateDisplay();
        }

        // Méthode pour mettre à jour l'affichage
        updateDisplay() {
            this.displayElement.innerText = this.currentOperand;
        }
    }

    // --- 3. Initialisation et Écouteurs d'Événements ---

    // Crée une nouvelle instance de la calculatrice
    const calculator = new Calculator(displayElement);

    // Ajoute les écouteurs pour les boutons de chiffres
    numberButtons.forEach(button => {
        button.addEventListener('click', () => {
            calculator.appendNumber(button.innerText);
        });
    });

    // Ajoute les écouteurs pour les boutons d'opérations
    operatorButtons.forEach(button => {
        button.addEventListener('click', () => {
            calculator.chooseOperation(button.innerText);
        });
    });

    // Écouteur pour le bouton décimal (le point)
    decimalButton.addEventListener('click', () => {
        calculator.appendNumber(decimalButton.innerText);
    });

    // Écouteur pour le bouton "Égal"
    equalsButton.addEventListener('click', () => {
        calculator.compute();
    });

    // Écouteur pour le bouton "Clear" (AC)
    clearButton.addEventListener('click', () => {
        calculator.clear();
    });

    // Écouteur pour le bouton "Delete" (DEL)
    deleteButton.addEventListener('click', () => {
        calculator.deleteNumber();
    });

});