
/**
 * PayloadAttributes
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface PayloadAttributes14 {
    /** TextType|xs:string */
    EchoTokenText?: string;
    /** xs:dateTime */
    Timestamp?: Date;
    /** NumberType|xs:decimal */
    Version?: number;
    /** ID_Type|xs:token */
    TrxID?: string;
    /** NumberType|xs:decimal */
    SeqNumber?: number;
    /** xs:token|Start,End,Rollback,InSeries,Continuation,Subsequent */
    TransactionStatusCode?: string;
    /** xs:language */
    PrimaryLangID?: string;
    /** xs:language */
    AltLangID?: string;
    /** xs:boolean */
    RetransmissionIndicator?: boolean;
    /** StringLength1to64|xs:string|minLength,maxLength */
    CorrelationID?: string;
}
