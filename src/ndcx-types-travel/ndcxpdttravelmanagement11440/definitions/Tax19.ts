import { CollectionPoint9 } from "./CollectionPoint9";
import { Conversion13 } from "./Conversion13";

/** Tax */
export interface Tax19 {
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
    CollectionPoint?: Array<CollectionPoint9>;
    /** xs:decimal */
    LocalAmount?: number;
    /** ShortDescSimpleType|xs:string|maxLength */
    Description?: string;
    /** Conversion */
    Conversion?: Conversion13;
    /** xs:decimal */
    FiledAmount?: number;
    /** AlphaNumericStringLength1to3 */
    FileTaxType?: string;
    /** AlphaNumericStringLength1to3 */
    AddlTaxType?: string;
    /** AlphaNumericStringLength1to3 */
    AddlFiledTaxType?: string;
}
