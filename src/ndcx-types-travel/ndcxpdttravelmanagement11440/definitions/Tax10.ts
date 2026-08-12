import { CollectionPoint5 } from "./CollectionPoint5";
import { Conversion7 } from "./Conversion7";

/** Tax */
export interface Tax10 {
    /** xs:string */
    Qualifier?: string;
    /** xs:decimal */
    Amount?: number;
    /** xs:string */
    Nation?: string;
    /** xs:string */
    TaxCode?: string;
    /** xs:string */
    TaxType?: string;
    /** CollectionPoint[] */
    CollectionPoint?: Array<CollectionPoint5>;
    /** xs:decimal */
    LocalAmount?: number;
    /** ShortDescSimpleType|xs:string|maxLength */
    Description?: string;
    /** Conversion */
    Conversion?: Conversion7;
    /** xs:decimal */
    FiledAmount?: number;
    /** AlphaNumericStringLength1to3 */
    FileTaxType?: string;
    /** AlphaNumericStringLength1to3 */
    AddlTaxType?: string;
    /** AlphaNumericStringLength1to3 */
    AddlFiledTaxType?: string;
}
