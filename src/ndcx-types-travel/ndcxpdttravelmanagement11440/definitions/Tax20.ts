import { CollectionPoint10 } from "./CollectionPoint10";
import { Conversion14 } from "./Conversion14";

/** Tax */
export interface Tax20 {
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
    CollectionPoint?: Array<CollectionPoint10>;
    /** xs:decimal */
    LocalAmount?: number;
    /** ShortDescSimpleType|xs:string|maxLength */
    Description?: string;
    /** Conversion */
    Conversion?: Conversion14;
    /** xs:decimal */
    FiledAmount?: number;
    /** AlphaNumericStringLength1to3 */
    FileTaxType?: string;
    /** AlphaNumericStringLength1to3 */
    AddlTaxType?: string;
    /** AlphaNumericStringLength1to3 */
    AddlFiledTaxType?: string;
}
