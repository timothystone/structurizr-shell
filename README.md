# Structurizr Shell

> The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", 
> "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", 
> "NOT RECOMMENDED", "MAY", and "OPTIONAL" in this document 
> are to be interpreted as described in BCP 14 [RFC2119](https://www.rfc-editor.org/rfc/rfc2119) [RFC8174](https://www.rfc-editor.org/rfc/rfc8174.txt) when, 
> and only when, they appear in all capitals, as shown here.

Structurizr Shell started in 2022 as a project to leverage Structurizr in rendering C4 architectural diagrams from project Git repositories and support Diagrams as Code.

C4 diagrams live closer to the project code. This enables software engineers and architects to "stay in the flow," removing the "swivel chair" of moving into new applications or "documentation wells" that never get updated. 

C4 diagrams are Spec Driven Development friendly.

`structurizr`-shell, this tool, SHOULD be copied to your executable path to launch Structurizr, the web tooling, for rendering C4 DSL.

## Quickstart

```shell
cp structurizr to/location/on/executable/path # echo $PATH, pick a favorite
cd project/clone/or/fork
```

`structurizr` will create a workspace to start editing.

```shell
cd docs # in the clone or fork
structurizr
```

This will create a `.structurizr` metadata folder (see note below) and `workspace.dsl` file. Go to `localhost:8080` to view the diagram, and edit the `workspace.dsl` for live updates.

To organize diagrams, consider `docs/c4`. Use the `-w | --workspace` command to load from a folder, or create a new workspace from scratch.

```shell
structurizr
# OR
structurizr -mw # --multi-workspace mode
```

Navigate to `localhost:8080`

>>> [!note] `.structurizr` metadata
This folder is safe to add to your Git exclusions (`.gitignore`) file.

It is a set of metadata with a high-churn rate that will result in unnecessary `chore` commits or noise in any changeset when not excluded.

`echo '**/.structurizr' >> .gitignore` should do it.
>>>

## Version note

Structurizr recently refactored its stack in Structurizr vNext.

`structurizr`-shell 2.0 supports Structurizr vNext. 1.x.x of this project will get patches, but is pinned to the last release of Structurizr Lite, `docker.io/structurizr/lite:2025.11.08`. `latest` is a no-op release that will exit with a console message to update.

ACD recommends upgrading to vNext. All the same support for diagramming, but without support for documentation and ADRs in the web application.

## Credit

structurizr-shell is based on the work of Simon Brown, creator of the [C4model](c4model.com). structurizr-shell, this tool, launches the structurizr/structurizr:latest Docker container in `local` mode. See [docs.structurizr.com](docs.structurizr.com) for detailed tutorials and documentation on the tooling and DSL.

The project logo is a derivative work of the C4 logo with a root shell (`#`) on a macOS window.

## Usage

```shell
Usage:
Usage:
	structurizr [-mw | --multi-workspace] [--no-edit] [--no-themes] [-sv | --save_millis <millis>] [-rf | --refresh_millis <millis>] [-mx <size>] [-t | --tag <container-tag>] [-d | --dir <path>] [-p | --port <port>] [-n | --name] [--logs] [--stop] [-V] [-h | --help]
	-mw, --multi-workspace default is false; to use multiple workspaces, use argument.
	--no-edit default is unset; to make diagrams Read Only, use argument.
	--no-themes default is false and loads default themes; to not load themes, use argument.
	-sv | --save-millis <millis> default is 5000 ms; to autosave more or less frequently.
	-rf | --refresh-millis <millis> default is 2000 ms; to refresh view more or less frequently
	-mx <size> default is 1MB; The size can be specified in bytes, KB, or MB, e.g., 1048576, 1024KB, 1MB.
		Mind performance with increases.
	-t | --tag <container-tag> default is "latest"
	-d, --dir <path> is mounted to the container at /usr/local/structurizr.
		This might be $(pwd) or a directory external to the project.
		The <path> should have a workspace.dsl and .structurizr folder.
	-p, --port <port> default is 8080. if in use, pick another available port.
	-n, --name <name> default is workspace. The friendly name for the running container.
	-l |--logs shows the logs for last started Structurizr container. See /tmp/structurizr_container_id.
	--stop the last started Structurizr container. See /tmp/structurizr_container_id.
	-V, --version show the current version.
	-h, --help this message
```

