import { AbilityBuilder, createMongoAbility } from "@casl/ability";

export function defineAbilitiesFor(user){
    const {can, cannot, build} = new AbilityBuilder(createMongoAbility);

    if(user.role === 'GOV'){
        can('manage', 'all')
    }

    if(user.role === "MANUFACTURER"){
        can('read', 'Unit');
        can('update', 'Unit', {
            currentOwner: user.participantId,
        });
    };

    if(user.role === 'CITIZEN'){
        can('read', 'Unit');
    }

    return build();
}