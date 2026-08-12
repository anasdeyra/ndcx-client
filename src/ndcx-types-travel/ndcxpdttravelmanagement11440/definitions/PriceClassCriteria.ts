
/**
 * PriceClassCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface PriceClassCriteria {
    /** ID_Type|xs:token */
    PriceClassID?: string;
    /** ID_Type|xs:token */
    PaxRefID?: Array<string>;
    /** ID_Type|xs:token */
    PaxSegmentRefID?: Array<string>;
    /** CodeType|xs:token */
    Code?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
}
