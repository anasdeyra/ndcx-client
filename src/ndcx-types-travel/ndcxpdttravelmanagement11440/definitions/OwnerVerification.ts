
/**
 * OwnerVerification
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface OwnerVerification {
    /** TextType|xs:string */
    Status?: string;
    /** TextType|xs:string */
    RemarkText?: string;
    /** IndType|xs:boolean */
    isEndUserRemark?: boolean;
}
