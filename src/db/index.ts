import { addRxPlugin, createRxDatabase, RxDatabase } from 'rxdb';
import { getRxStorageSQLiteTrial, getSQLiteBasicsQuickSQLite } from 'rxdb/plugins/storage-sqlite';
import { open } from 'react-native-quick-sqlite';
import { businessSchema } from './schemas/business.schema';
import { articleSchema } from './schemas/article.schema';
import { RxDBDevModePlugin } from 'rxdb/plugins/dev-mode';
import { wrappedValidateAjvStorage } from 'rxdb/plugins/validate-ajv';
import { replicateCouchDB } from 'rxdb/plugins/replication-couchdb';
import { Subject } from 'rxjs';

// Create a subject you can subscribe to in React components
export const syncStatus$ = new Subject<{ collection: string; status: string }>();

// Enable dev mode plugin (optional)
addRxPlugin(RxDBDevModePlugin);

export interface BusinessDocType {
  id: string;
  name: string;
}

export interface ArticleDocType {
  id: string;
  name: string;
  qty: number;
  selling_price: number;
  business_id: string;
}

export let dbPromise: Promise<RxDatabase> | null = null;

export const initDatabase = async (): Promise<RxDatabase> => {
  if (!dbPromise) {
    dbPromise = createRxDatabase({
      name: 'articleappdb',
      storage: wrappedValidateAjvStorage({
        storage: getRxStorageSQLiteTrial({
          sqliteBasics: getSQLiteBasicsQuickSQLite(open),
        }),
      }),
      multiInstance: false,
      eventReduce: true,
    }).then(async (db) => {
      await db.addCollections({
        businesses: { schema: businessSchema },
        articles: { schema: articleSchema },
      });

      // -------------------------------
      // 🔄 CouchDB Replication Setup
      // -------------------------------
      const COUCHDB_URL = 'http://admin:password@192.168.1.7:5984/articleappdb/';

      const businessReplication = replicateCouchDB({
        replicationIdentifier: 'businesses-sync',   // ✅ required unique id
        collection: db.businesses,
        url: COUCHDB_URL,
        live: true,
        retryTime: 5000,
        push: { batchSize: 10 },
        pull: { batchSize: 10 }
      });

      businessReplication.error$.subscribe((err) => {
        syncStatus$.next({ collection: 'businesses', status: `Error: ${err.message}` });
      });

      businessReplication.active$.subscribe((isActive) => {
        syncStatus$.next({
          collection: 'businesses',
          status: isActive ? 'Syncing...' : 'Idle',
        });
      });

      businessReplication.canceled$.subscribe(() => {
        syncStatus$.next({ collection: 'businesses', status: 'Cancelled' });
      });


      const articleReplication = replicateCouchDB({
        replicationIdentifier: 'articles-sync',    // ✅ required unique id
        collection: db.articles,
        url: COUCHDB_URL,
        live: true,
        retryTime: 5000,
        push: { batchSize: 10 },
        pull: { batchSize: 10 }
      });

      articleReplication.error$.subscribe((err) => {
        syncStatus$.next({ collection: 'articles', status: `Error: ${err.message}` });
      });

      articleReplication.active$.subscribe((isActive) => {
        syncStatus$.next({
          collection: 'articles',
          status: isActive ? 'Syncing...' : 'Idle',
        });
      });

      articleReplication.canceled$.subscribe(() => {
        syncStatus$.next({ collection: 'articles', status: 'Cancelled' });
      });

      return db;
    });
  }
  return dbPromise;
};
