
/**
 * Commission
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface Commission2 {
    /** xs:decimal */
    Amount?: number;
    /** PercentType|xs:decimal */
    Percentage?: number;
    /** CodeType|xs:token */
    CommissionCode?: string;
    /** TextType|xs:string */
    RemarkText?: Array<string>;
}
