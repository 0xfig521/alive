module alive::protocol;

use sui::event;
use sui::object::{Self, ID, UID};
use sui::transfer;
use sui::tx_context::TxContext;

const ENotAlive: u64 = 0;
const EInvalidEnergy: u64 = 1;
const EInvalidMood: u64 = 2;
const EInvalidRelationshipType: u64 = 3;
const EInvalidStrength: u64 = 4;

const MAX_ENERGY: u64 = 100;
const MAX_MOOD: u8 = 5;
const MAX_RELATIONSHIP_TYPE: u8 = 4;
const MAX_STRENGTH: u64 = 100;

public struct PROTOCOL has drop {}

public struct ProtocolCap has key, store {
    id: UID,
}

public struct LivingObject has key, store {
    id: UID,
    owner: address,
    energy: u64,
    mood: u8,
    age: u64,
    reputation: u64,
    evolution_stage: u64,
    dna_hash: vector<u8>,
    personality_hash: vector<u8>,
    alive: bool,
    created_at: u64,
    updated_at: u64,
}

public struct Relationship has key, store {
    id: UID,
    source: ID,
    target: ID,
    relationship_type: u8,
    strength: u64,
    created_at: u64,
}

public struct MutationEvent has key, store {
    id: UID,
    object_id: ID,
    mutation_type: u8,
    mutation_hash: vector<u8>,
    created_at: u64,
}

public struct LivingObjectCreated has copy, drop {
    object_id: ID,
    owner: address,
    energy: u64,
    mood: u8,
    evolution_stage: u64,
    created_at: u64,
}

public struct LifecycleUpdated has copy, drop {
    object_id: ID,
    energy: u64,
    mood: u8,
    age: u64,
    reputation: u64,
    evolution_stage: u64,
    alive: bool,
    updated_at: u64,
}

public struct RelationshipCreated has copy, drop {
    relationship_id: ID,
    source: ID,
    target: ID,
    relationship_type: u8,
    strength: u64,
    created_at: u64,
}

public struct MutationRecorded has copy, drop {
    mutation_id: ID,
    object_id: ID,
    mutation_type: u8,
    mutation_hash: vector<u8>,
    created_at: u64,
}

fun init(_: PROTOCOL, ctx: &mut TxContext) {
    transfer::public_transfer(ProtocolCap { id: object::new(ctx) }, ctx.sender());
}

public fun create_object(
    energy: u64,
    mood: u8,
    dna_hash: vector<u8>,
    personality_hash: vector<u8>,
    created_at: u64,
    ctx: &mut TxContext,
): LivingObject {
    assert!(energy <= MAX_ENERGY, EInvalidEnergy);
    assert!(mood <= MAX_MOOD, EInvalidMood);

    let object = LivingObject {
        id: object::new(ctx),
        owner: ctx.sender(),
        energy,
        mood,
        age: 0,
        reputation: 0,
        evolution_stage: 1,
        dna_hash,
        personality_hash,
        alive: true,
        created_at,
        updated_at: created_at,
    };

    event::emit(LivingObjectCreated {
        object_id: object::id(&object),
        owner: object.owner,
        energy: object.energy,
        mood: object.mood,
        evolution_stage: object.evolution_stage,
        created_at,
    });

    object
}

entry fun create_object_to_sender(
    energy: u64,
    mood: u8,
    dna_hash: vector<u8>,
    personality_hash: vector<u8>,
    created_at: u64,
    ctx: &mut TxContext,
) {
    let object = create_object(energy, mood, dna_hash, personality_hash, created_at, ctx);
    transfer::public_transfer(object, ctx.sender());
}

public fun update_lifecycle(
    object: &mut LivingObject,
    _: &ProtocolCap,
    energy: u64,
    mood: u8,
    age: u64,
    reputation: u64,
    evolution_stage: u64,
    alive: bool,
    updated_at: u64,
) {
    assert!(object.alive, ENotAlive);
    assert!(energy <= MAX_ENERGY, EInvalidEnergy);
    assert!(mood <= MAX_MOOD, EInvalidMood);

    object.energy = energy;
    object.mood = mood;
    object.age = age;
    object.reputation = reputation;
    object.evolution_stage = evolution_stage;
    object.alive = alive;
    object.updated_at = updated_at;

    event::emit(LifecycleUpdated {
        object_id: object::id(object),
        energy,
        mood,
        age,
        reputation,
        evolution_stage,
        alive,
        updated_at,
    });
}

public fun create_relationship(
    _: &ProtocolCap,
    source: ID,
    target: ID,
    relationship_type: u8,
    strength: u64,
    created_at: u64,
    ctx: &mut TxContext,
): Relationship {
    assert!(relationship_type <= MAX_RELATIONSHIP_TYPE, EInvalidRelationshipType);
    assert!(strength <= MAX_STRENGTH, EInvalidStrength);

    let relationship = Relationship {
        id: object::new(ctx),
        source,
        target,
        relationship_type,
        strength,
        created_at,
    };

    event::emit(RelationshipCreated {
        relationship_id: object::id(&relationship),
        source,
        target,
        relationship_type,
        strength,
        created_at,
    });

    relationship
}

entry fun create_relationship_to_sender(
    cap: &ProtocolCap,
    source: ID,
    target: ID,
    relationship_type: u8,
    strength: u64,
    created_at: u64,
    ctx: &mut TxContext,
) {
    let relationship = create_relationship(cap, source, target, relationship_type, strength, created_at, ctx);
    transfer::public_transfer(relationship, ctx.sender());
}

public fun create_mutation_event(
    _: &ProtocolCap,
    object_id: ID,
    mutation_type: u8,
    mutation_hash: vector<u8>,
    created_at: u64,
    ctx: &mut TxContext,
): MutationEvent {
    let mutation = MutationEvent {
        id: object::new(ctx),
        object_id,
        mutation_type,
        mutation_hash,
        created_at,
    };

    event::emit(MutationRecorded {
        mutation_id: object::id(&mutation),
        object_id,
        mutation_type,
        mutation_hash,
        created_at,
    });

    mutation
}

entry fun create_mutation_event_to_sender(
    cap: &ProtocolCap,
    object_id: ID,
    mutation_type: u8,
    mutation_hash: vector<u8>,
    created_at: u64,
    ctx: &mut TxContext,
) {
    let mutation = create_mutation_event(cap, object_id, mutation_type, mutation_hash, created_at, ctx);
    transfer::public_transfer(mutation, ctx.sender());
}

public fun owner(object: &LivingObject): address {
    object.owner
}

public fun energy(object: &LivingObject): u64 {
    object.energy
}

public fun mood(object: &LivingObject): u8 {
    object.mood
}

public fun age(object: &LivingObject): u64 {
    object.age
}

public fun reputation(object: &LivingObject): u64 {
    object.reputation
}

public fun evolution_stage(object: &LivingObject): u64 {
    object.evolution_stage
}

public fun alive(object: &LivingObject): bool {
    object.alive
}
