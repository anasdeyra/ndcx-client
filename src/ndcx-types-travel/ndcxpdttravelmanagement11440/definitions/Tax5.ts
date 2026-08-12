import { CollectionPoint2 } from "./CollectionPoint2";
import { Conversion3 } from "./Conversion3";

/** Tax */
export interface Tax5 {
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
    CollectionPoint?: Array<CollectionPoint2>;
    /** xs:decimal */
    LocalAmount?: number;
    /** ShortDescSimpleType|xs:string|maxLength */
    Description?: string;
    /** Conversion */
    Conversion?: Conversion3;
    /** xs:decimal */
    FiledAmount?: number;
    /** AlphaNumericStringLength1to3 */
    FileTaxType?: string;
    /** AlphaNumericStringLength1to3 */
    AddlTaxType?: string;
    /** AlphaNumericStringLength1to3 */
    AddlFiledTaxType?: string;
}
