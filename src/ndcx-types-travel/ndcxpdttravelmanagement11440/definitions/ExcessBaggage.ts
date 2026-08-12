
/** ExcessBaggage */
export interface ExcessBaggage {
    /** xs:decimal */
    Amount?: number;
    /** IATA_CodeType|xs:string|pattern */
    UnitOfMeasureCode?: string;
    /** xs:decimal */
    Quantity?: number;
    /** xs:string|minLength,maxLength */
    UnitOfMeasure?: string;
}
