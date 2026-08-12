
/**
 * SecurePaymentAuthenticationInstructionsVersion2
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface SecurePaymentAuthenticationInstructionsVersion2 {
    /** NumberType|xs:decimal */
    AcquirerBankIdentificationNumber?: number;
    /** IndType|xs:boolean */
    ChallengeMandateInd?: boolean;
    /** URI_Type|xs:anyURI */
    RequestorURI?: string;
}
