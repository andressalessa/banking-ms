import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Kafka } from 'kafkajs';
import type { Env } from '../config/env.js';

@Injectable()
export class KafkaService {
  readonly client: Kafka;

  constructor(config: ConfigService<Env, true>) {
    this.client = new Kafka({
      clientId: config.get('KAFKA_CLIENT_ID', { infer: true }),
      brokers: config.get('KAFKA_BROKERS', { infer: true }).split(',').map((broker) => broker.trim()),
    });
  }
}
