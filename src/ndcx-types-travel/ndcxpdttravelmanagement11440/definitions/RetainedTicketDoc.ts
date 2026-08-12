
/**
 * RetainedTicketDoc
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface RetainedTicketDoc {
    /** TicketNumberSimpleType|xs:string|minLength,maxLength */
    TicketNumber?: string;
    /** ID_Type|xs:token */
    PaxID?: string;
    /** IATA_CodeType|xs:string|pattern */
    Type?: string;
}
