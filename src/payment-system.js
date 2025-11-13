/* eslint-disable max-classes-per-file */

class Payment {
  constructor(amount, recipient) {
    this.amount = amount;
    this.recipient = recipient;
    this.status = "pending";
  }
  process() {
    this.status = "completed";
    return `Payment of $${this.amount} to ${this.recipient} completed`;
  }
  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status}`;
  }
}

class CreditCardPayment extends Payment {
  constructor(amount, recipient, cardNumber) {
    super(amount, recipient);
    this.cardNumber = cardNumber;
  }
  getMaskedCard() {
    return '****' + this.cardNumber.slice(-4);
  }
  process() {
    this.status = "completed";
    return `Payment of $${this.amount} to ${this.recipient} completed via Credit Card ${this.getMaskedCard()}`;
  }
  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status} (Card: ${this.getMaskedCard()})`;
  }

}

class PayPalPayment extends Payment {
  constructor(amount, recipient, email) {
    super(amount, recipient);
    this.email = email;
  }
  process() {
    this.status = 'completed';
    return `Payment of $${this.amount} to ${this.recipient} completed via PayPal (${this.email})`;
  }
  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status} (PayPal: ${this.email})`;
  }
}

const processPayments = (payments) => {
  let total = 0;

  for (const payment of payments) {
    console.log(payment.getDetails());
    console.log(payment.process());
    total += payment.amount;
  }
  return total;
};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
