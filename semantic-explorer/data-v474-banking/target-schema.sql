CREATE TABLE lending.loan (loan_id BIGINT PRIMARY KEY, borrower_id BIGINT NOT NULL);
CREATE TABLE lending.payment (payment_id BIGINT PRIMARY KEY, loan_id BIGINT REFERENCES lending.loan(loan_id));
CREATE TABLE lending.repayment (repayment_id BIGINT PRIMARY KEY, loan_id BIGINT REFERENCES lending.loan(loan_id));
