
/**
 * Fee
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Fee18 {
    /** xs:decimal */
    Amount?: number;
    /** IndType|xs:boolean */
    RefundInd?: boolean;
    /** TextType|xs:string */
    DescText?: string;
    /** TextType|xs:string */
    DesigText?: string;
    /** xs:decimal */
    LocalAmount?: number;
    /** IndType|xs:boolean */
    ApproximateInd?: boolean;
}
