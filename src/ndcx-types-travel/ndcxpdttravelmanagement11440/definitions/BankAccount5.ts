
/**
 * BankAccount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface BankAccount5 {
    /** ID_Type|xs:token */
    AccountID?: string;
    /** TextType|xs:string */
    AccountTypeText?: string;
    /** ID_Type|xs:token */
    BankID?: string;
    /** NumberType|xs:decimal */
    CheckNumber?: number;
    /** ProperNameValue|xs:token|minLength,maxLength */
    OwnerName?: string;
}
