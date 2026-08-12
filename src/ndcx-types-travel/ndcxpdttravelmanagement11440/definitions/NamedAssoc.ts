import { Group } from "./Group";
import { List1 } from "./List1";
import { UniqueKeyId } from "./UniqueKeyId";

/** NamedAssoc */
export interface NamedAssoc {
    /** Group[] */
    Group?: Array<Group>;
    /** List[] */
    List?: Array<List1>;
    /** UniqueKeyID[] */
    UniqueKeyID?: Array<UniqueKeyId>;
}
