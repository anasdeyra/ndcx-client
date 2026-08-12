import { CollectionPoint } from "./CollectionPoint";
import { Conversion1 } from "./Conversion1";

/** Tax */
export interface Tax {
    /** xsd:string */
    Qualifier?: string;
    /** xsd:decimal */
    Amount?: number;
    /** xsd:string */
    Nation?: string;
    /** xsd:string */
    TaxCode?: string;
    /** xsd:string */
    TaxType?: string;
    /** CollectionPoint[] */
    CollectionPoint?: Array<CollectionPoint>;
    /** xsd:decimal */
    LocalAmount?: number;
    /** ShortDescSimpleType|xsd:string|maxLength */
    Description?: string;
    /** Conversion */
    Conversion?: Conversion1;
    /** xsd:decimal */
    FiledAmount?: number;
    /** AlphaNumericStringLength1to3 */
    FileTaxType?: string;
    /** AlphaNumericStringLength1to3 */
    AddlTaxType?: string;
    /** AlphaNumericStringLength1to3 */
    AddlFiledTaxType?: string;
}
