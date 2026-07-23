FROM postgres:17

ARG PAGILA_REF=master

# The official Postgres image runs these in filename order when the data
# directory is initialized for the first time.
ADD https://raw.githubusercontent.com/devrimgunduz/pagila/${PAGILA_REF}/pagila-schema.sql /docker-entrypoint-initdb.d/01-pagila-schema.sql
ADD https://raw.githubusercontent.com/devrimgunduz/pagila/${PAGILA_REF}/pagila-data.sql /docker-entrypoint-initdb.d/02-pagila-data.sql

RUN chmod 0444 /docker-entrypoint-initdb.d/*.sql
