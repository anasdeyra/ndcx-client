import { CollectionPoint8 } from "./CollectionPoint8";
import { Conversion11 } from "./Conversion11";

/** Tax */
export interface Tax15 {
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
    CollectionPoint?: Array<CollectionPoint8>;
    /** xs:decimal */
    LocalAmount?: number;
    /** ShortDescSimpleType|xs:string|maxLength */
    Description?: string;
    /** Conversion */
    Conversion?: Conversion11;
    /** xs:decimal */
    FiledAmount?: number;
    /** AlphaNumericStringLength1to3 */
    FileTaxType?: string;
    /** AlphaNumericStringLength1to3 */
    AddlTaxType?: string;
    /** AlphaNumericStringLength1to3 */
    AddlFiledTaxType?: string;
}
