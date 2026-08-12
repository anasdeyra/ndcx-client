
/**
 * SecurePaymentAuthenticationInstructionsVersion2
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface SecurePaymentAuthenticationInstructionsVersion23 {
    /** NumberType|xs:decimal */
    AcquirerBankIdentificationNumber?: number;
    /** IndType|xs:boolean */
    ChallengeMandateInd?: boolean;
    /** URI_Type|xs:anyURI */
    RequestorURI?: string;
}
