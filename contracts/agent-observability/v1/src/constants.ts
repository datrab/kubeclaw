export const AGENT_OBSERVABILITY_SCHEMA_VERSION = 1 as const;

export const AGENT_OBSERVABILITY_SOURCE = 'openclaw.plugin.agent-observer' as const;

export const AGENT_OBSERVABILITY_CONTROL_STREAM = 'pipeline:agent-observability:control:v1' as const;
export const AGENT_OBSERVABILITY_PAYLOAD_STREAM = 'pipeline:agent-observability:payload:v1' as const;
export const AGENT_OBSERVABILITY_DEADLETTER_STREAM = 'pipeline:agent-observability:deadletter:v1' as const;

export const AGENT_OBSERVABILITY_REDIS_DATA_FIELD = 'data' as const;

export const AGENT_OBSERVABILITY_ABSOLUTE_MAX_EVENT_BYTES = 5 * 1024 * 1024;
export const AGENT_OBSERVABILITY_PAYLOAD_TOO_LARGE_REASON = 'agent_observability_payload_too_large' as const;

// Raw, passive observations. Adding a name here wires registration, validation and routing.
export const RAW_HOOKS = Object.freeze([
  'run_stopped',
  'subagent_progress',
  'before_compaction',
  'after_compaction',
  'before_reset',
  'before_model_resolve',
  'before_model_request',
  'tool_result_persist',
  'skill_changed',
  'before_dispatch',
  'gateway_start',
  'gateway_stop',
] as const);

// Unlinked tools must never be promoted as correlated tool calls.
export const RAW_EVENT_HOOKS = Object.freeze([...RAW_HOOKS, 'before_tool_call', 'after_tool_call'] as const);
export const RAW_TYPES = Object.freeze(RAW_EVENT_HOOKS.map(hook => `openclaw.hook.${hook}` as const));

export const AGENT_OBSERVABILITY_INGRESS_EVENT_TYPES = Object.freeze([
  ...RAW_TYPES,
  'openclaw.agent.ended',
  'openclaw.llm.input',
  'openclaw.llm.output',
  'openclaw.subagent.spawned',
  'openclaw.subagent.delivery_target',
  'openclaw.subagent.ended',
  'openclaw.tool.started',
  'openclaw.tool.finished',
  'openclaw.model.started',
  'openclaw.model.ended',
  'openclaw.model.usage',
  'openclaw.session.started',
  'openclaw.session.ended',
] as const);

export const AGENT_OBSERVABILITY_DIAGNOSTICS = Object.freeze([
  'model.usage',
] as const);

export const AGENT_OBSERVABILITY_HOOKS = Object.freeze([
  ...RAW_HOOKS,
  'agent_end',
  'llm_input',
  'llm_output',
  'subagent_spawned',
  'subagent_delivery_target',
  'subagent_ended',
  'before_tool_call',
  'after_tool_call',
  'model_call_started',
  'model_call_ended',
  'session_start',
  'session_end',
] as const);
