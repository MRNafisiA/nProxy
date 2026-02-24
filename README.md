# nProxy - A Multi-Mode Proxy Forwarding System

## Overview

nProxy is a Node.js-based proxy forwarding system that acts as an intermediary between incoming connections and outgoing destinations, enabling traffic direction tracking and bidirectional flow management.

## Core Architecture

### Input Modes (Where traffic comes from)

#### 1. SOCKS Mode

- Starts a SOCKS5 proxy server using the `socksv5` package
- Listens on specified port
- Each new connection gets a unique local ID (incremental counter)
- Forwards traffic to configured output

#### 2. WebSocket (WS) Mode

- **Active Mode**: Initiates a single WebSocket connection to a remote WS server at specified address
- **Passive Mode**: Starts a WebSocket server listening on specified port, accepts exactly ONE connection then stops accepting
- Each connection requires 64-character secret authentication:
    - **Passive mode**: Validates incoming connection has correct secret
    - **Active mode**: Sends secret to authenticate with remote server

### Output Modes (Where traffic goes to)

#### 1. Internet Mode

- Direct forwarding to the public internet
- Standard proxy behavior

#### 2. WebSocket (WS) Mode

- **Active Mode**: Forwards traffic by establishing a single WebSocket connection to remote server with secret authentication
- **Passive Mode**: Waits for exactly one incoming WebSocket connection, validates secret, then forwards traffic through

## Example Configurations

### SOCKS to Internet proxy

```json
{
    "input": {
        "mode": "socks",
        "host": "0.0.0.0",
        "port": 1080,
        "authentication": { "username": "user", "password": "123" }
    },
    "output": { "mode": "internet" }
}
```

### Secure WebSocket Chain

```json
{
    "input": {
        "mode": "ws",
        "authentication": "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2",
        "type": "passive",
        "host": "0.0.0.0",
        "port": 8080
    },
    "output": {
        "mode": "ws",
        "authentication": "f2e1d0c9b8a7z6y5x4w3v2u1t0s9r8q7p6o5n4m3l2k1j0i9h8g7f6e5d4c3b2a1",
        "type": "active",
        "target": "ws://remote:9090"
    }
}
```

### SOCKS to WebSocket

```json
{
    "input": {
        "mode": "socks",
        "host": "0.0.0.0",
        "port": 1080,
        "authentication": "none"
    },
    "output": {
        "mode": "ws",
        "type": "active",
        "target": "ws://proxy:8080",
        "secret": "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2"
    }
}
```

The system is designed to be composable, allowing multiple nProxy instances to form chains, secured by 64-character secrets between hops.
