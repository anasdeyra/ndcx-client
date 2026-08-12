
/** Airline */
export interface Airline {
    /** UniqueStringID_SimpleType|xs:string|minLength */
    ID?: string;
    /** xs:string */
    Name?: string;
    /** CountrySimpleType|xs:string|pattern */
    CountryCode?: string;
}
