FROM postgres:18

COPY --from=ghcr.io/pglayers/pgx-pgvector:18 / /extensions/pgvector/
COPY --from=ghcr.io/pglayers/pgx-postgis:18 / /extensions/postgis/

RUN echo "extension_control_path = '/extensions/pgvector/share:/extensions/postgis/share:\$system'" \
    >> /usr/share/postgresql/postgresql.conf.sample && \
    echo "dynamic_library_path = '/extensions/pgvector/lib:/extensions/postgis/lib:\$libdir'" \
    >> /usr/share/postgresql/postgresql.conf.sample

RUN for directory in /extensions/*/lib; do echo "$directory"; done \
    > /etc/ld.so.conf.d/pglayers.conf && ldconfig
