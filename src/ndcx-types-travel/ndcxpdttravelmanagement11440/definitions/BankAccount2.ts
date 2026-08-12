
/**
 * BankAccount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface BankAccount2 {
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    BankID?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    AccountType?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    AccountNumber?: string;
}
